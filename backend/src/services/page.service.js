import mongoose from "mongoose";
import { Page } from "../models/page.model.js";
import { ApiError } from "../utils/ApiError.js";
import {
    getPageImagePublicIds,
    deletePageImageIfUnusedService,
} from "./pageImage.service.js";

// Convert text into URL-friendly slug
const slugify = (text) => {
    return text
        .toString()
        .trim()
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
};

// Generate a unique slug
const generateUniqueSlug = async (value, excludeId = null) => {
    const baseSlug = slugify(value);

    if (!baseSlug) {
        throw new ApiError(400, "Unable to generate a valid slug.");
    }

    let slug = baseSlug;
    let counter = 1;

    while (true) {
        const filter = { slug };

        if (excludeId) {
            filter._id = { $ne: excludeId };
        }

        const existingPage = await Page.exists(filter);

        if (!existingPage) {
            return slug;
        }

        slug = `${baseSlug}-${counter}`;
        counter++;
    }
};

// Validate MongoDB ObjectId
const validatePageId = (id) => {
    if (!mongoose.isValidObjectId(id)) {
        throw new ApiError(400, "Invalid page ID.");
    }
};

// Create Page
export const createPageService = async (payload, authorId) => {
    if (!mongoose.isValidObjectId(authorId)) {
        throw new ApiError(401, "Invalid admin account.");
    }

    const slug = await generateUniqueSlug(payload.slug || payload.title);

    const page = await Page.create({
        ...payload,
        slug,
        author: authorId,
        publishedAt: payload.status === "published" ? new Date() : null,
    });

    return page;
};

// Get all Pages with pagination and filters
export const getPagesService = async (query = {}) => {
    const page = Math.max(1, Number.parseInt(query.page, 10) || 1);

    const limit = Math.min(
        100,
        Math.max(1, Number.parseInt(query.limit, 10) || 10)
    );

    const filter = {};

    if (query.status) {
        if (!["draft", "published"].includes(query.status)) {
            throw new ApiError(400, "Invalid page status.");
        }

        filter.status = query.status;
    }

    if (query.search?.trim()) {
        const search = query.search
            .trim()
            .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        filter.$or = [
            { title: { $regex: search, $options: "i" } },
            { slug: { $regex: search, $options: "i" } },
            { excerpt: { $regex: search, $options: "i" } },
        ];
    }

    const [pages, total] = await Promise.all([
        Page.find(filter)
            .populate("author", "name email")
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .lean(),

        Page.countDocuments(filter),
    ]);

    return {
        pages,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
            hasNextPage: page * limit < total,
            hasPrevPage: page > 1,
        },
    };
};

// Get Page by ID
export const getPageByIdService = async (id) => {
    validatePageId(id);

    const page = await Page.findById(id)
        .populate("author", "name email")
        .lean();

    if (!page) {
        throw new ApiError(404, "Page not found.");
    }

    return page;
};

// Update Page

export const updatePageService = async (id, payload) => {
    validatePageId(id);

    const existingPage = await Page.findById(id);

    if (!existingPage) {
        throw new ApiError(404, "Page not found.");
    }

    // Keep old image references before updating
    const oldImageIds = getPageImagePublicIds(existingPage);

    const updateData = { ...payload };

    if (payload.title || payload.slug) {
        updateData.slug = await generateUniqueSlug(
            payload.slug || payload.title || existingPage.slug,
            id
        );
    }

    if (payload.status === "published" && existingPage.status !== "published") {
        updateData.publishedAt = new Date();
    }

    if (payload.status === "draft") {
        updateData.publishedAt = null;
    }

    Object.assign(existingPage, updateData);

    await existingPage.save();

    // Find images removed from this Page
    const currentImageIds = new Set(getPageImagePublicIds(existingPage));

    const removedImageIds = oldImageIds.filter(
        (publicId) => !currentImageIds.has(publicId)
    );

    // Delete only images that are no longer used anywhere
    for (const publicId of removedImageIds) {
        try {
            await deletePageImageIfUnusedService(publicId);
        } catch (error) {
            console.error(
                `Failed to cleanup page image ${publicId}:`,
                error.message
            );
        }
    }

    return existingPage;
};


// Delete Page

export const deletePageService = async (id) => {
    validatePageId(id);

    const page = await Page.findById(id);

    if (!page) {
        throw new ApiError(404, "Page not found.");
    }

    // Collect image references before deleting the Page
    const imagePublicIds = getPageImagePublicIds(page);

    await page.deleteOne();

    // Cleanup images after successful Page deletion
    for (const publicId of imagePublicIds) {
        try {
            await deletePageImageIfUnusedService(publicId);
        } catch (error) {
            console.error(
                `Failed to cleanup page image ${publicId}:`,
                error.message
            );
        }
    }

    return page;
};


// Publish Page
export const publishPageService = async (id) => {
    validatePageId(id);

    const page = await Page.findById(id);

    if (!page) {
        throw new ApiError(404, "Page not found.");
    }

    if (page.status === "published") {
        throw new ApiError(409, "Page is already published.");
    }

    page.status = "published";
    page.publishedAt = new Date();

    await page.save();

    return page;
};

// Unpublish Page
export const unpublishPageService = async (id) => {
    validatePageId(id);

    const page = await Page.findById(id);

    if (!page) {
        throw new ApiError(404, "Page not found.");
    }

    if (page.status === "draft") {
        throw new ApiError(409, "Page is already a draft.");
    }

    page.status = "draft";
    page.publishedAt = null;

    await page.save();

    return page;
};

// Get published Pages for public website
export const getPublicPagesService = async (query = {}) => {
    const page = Math.max(1, Number.parseInt(query.page, 10) || 1);

    const limit = Math.min(
        100,
        Math.max(1, Number.parseInt(query.limit, 10) || 24)
    );

    const filter = {
        status: "published",
        publishedAt: { $ne: null },
    };

    if (query.search?.trim()) {
        const search = query.search
            .trim()
            .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        filter.$or = [
            { title: { $regex: search, $options: "i" } },
            { slug: { $regex: search, $options: "i" } },
            { excerpt: { $regex: search, $options: "i" } },
        ];
    }

    const [pages, total] = await Promise.all([
        Page.find(filter)
            .select(
                "title slug excerpt featuredImage publishedAt metaTitle metaDescription createdAt updatedAt"
            )
            .sort({ publishedAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .lean(),

        Page.countDocuments(filter),
    ]);

    return {
        pages,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
            hasNextPage: page * limit < total,
            hasPrevPage: page > 1,
        },
    };
};

// Get one published Page by slug
export const getPublicPageBySlugService = async (slug) => {
    const page = await Page.findOne({
        slug: slug.toLowerCase(),
        status: "published",
        publishedAt: { $ne: null },
    })
        .select("-author -imagePublicId")
        .lean();

    if (!page) {
        throw new ApiError(404, "Published page not found.");
    }

    return page;
};
