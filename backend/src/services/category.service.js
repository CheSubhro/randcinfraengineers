import mongoose from "mongoose";
import { Category } from "../models/category.model.js";
import { ApiError } from "../utils/ApiError.js";
import {
    uploadCategoryImageToCloudinary,
    deleteCategoryImageFromCloudinary,
} from "./categoryImage.service.js";

const slugify = (value) =>
    value
        .toLowerCase()
        .trim()
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 100);

const generateUniqueSlug = async (value, excludeId = null) => {
    const baseSlug = slugify(value);

    if (!baseSlug) {
        throw new ApiError(400, "A valid category name or slug is required");
    }

    let slug = baseSlug;
    let counter = 1;

    while (
        await Category.exists({
            slug,
            ...(excludeId && { _id: { $ne: excludeId } }),
        })
    ) {
        counter += 1;
        const suffix = `-${counter}`;
        slug = `${baseSlug.slice(0, 100 - suffix.length)}${suffix}`;
    }

    return slug;
};

const validateParent = async (parentId, categoryId = null) => {
    if (!parentId) return null;

    if (!mongoose.isValidObjectId(parentId)) {
        throw new ApiError(400, "Invalid parent category ID");
    }

    if (categoryId && parentId.toString() === categoryId.toString()) {
        throw new ApiError(400, "A category cannot be its own parent");
    }

    const parent = await Category.findById(parentId).select("_id");

    if (!parent) {
        throw new ApiError(404, "Parent category not found");
    }

    // Prevent circular parent-child relationships.
    const visited = new Set();
    let currentId = parentId;

    while (currentId) {
        const id = currentId.toString();

        if (visited.has(id)) {
            throw new ApiError(400, "Invalid circular category hierarchy");
        }

        visited.add(id);

        if (categoryId && id === categoryId.toString()) {
            throw new ApiError(
                400,
                "You cannot move a category inside its own child category"
            );
        }

        const currentCategory = await Category.findById(currentId)
            .select("parentId")
            .lean();

        currentId = currentCategory?.parentId || null;
    }

    return parentId;
};

const cleanupUploadedImage = async (publicId) => {
    if (!publicId) return;

    try {
        await deleteCategoryImageFromCloudinary(publicId);
    } catch (error) {
        console.error("Uploaded category image cleanup failed:", {
            publicId,
            error: error.message,
        });
    }
};

export const createCategoryService = async (payload, imageFile) => {
    let uploadedImage = null;

    try {
        const parentId = await validateParent(payload.parentId);

        const slug = await generateUniqueSlug(payload.slug || payload.name);

        if (imageFile) {
            uploadedImage = await uploadCategoryImageToCloudinary(
                imageFile.buffer
            );
        }

        const category = await Category.create({
            name: payload.name,
            slug,
            description: payload.description || "",
            parentId,
            isActive: payload.isActive ?? true,
            imageUrl: uploadedImage?.imageUrl || null,
            imagePublicId: uploadedImage?.imagePublicId || null,
        });

        return category;
    } catch (error) {
        await cleanupUploadedImage(uploadedImage?.imagePublicId);

        if (error.code === 11000) {
            throw new ApiError(409, "Category slug already exists");
        }

        throw error;
    }
};

export const getCategoriesService = async (query = {}) => {
    const {
        search,
        parentId,
        isActive,
        page = 1,
        limit = 50,
        tree = "false",
    } = query;

    const pageNumber = Math.max(Number(page) || 1, 1);
    const limitNumber = Math.min(Math.max(Number(limit) || 50, 1), 100);

    const filter = {};

    if (search?.trim()) {
        const escapedSearch = search
            .trim()
            .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        filter.$or = [
            { name: { $regex: escapedSearch, $options: "i" } },
            { slug: { $regex: escapedSearch, $options: "i" } },
        ];
    }

    if (parentId === "root") {
        filter.parentId = null;
    } else if (parentId && mongoose.isValidObjectId(parentId)) {
        filter.parentId = parentId;
    }

    if (isActive === "true" || isActive === "false") {
        filter.isActive = isActive === "true";
    }

    const [categories, total] = await Promise.all([
        Category.find(filter)
            .populate("parentId", "name slug")
            .sort({ name: 1 })
            .skip((pageNumber - 1) * limitNumber)
            .limit(limitNumber)
            .lean(),

        Category.countDocuments(filter),
    ]);

    if (tree === "true" && !search && !parentId && !isActive) {
        const allCategories = await Category.find().sort({ name: 1 }).lean();

        const categoryMap = new Map();

        allCategories.forEach((category) => {
            category.children = [];
            categoryMap.set(category._id.toString(), category);
        });

        const roots = [];

        allCategories.forEach((category) => {
            const parent = category.parentId
                ? categoryMap.get(category.parentId.toString())
                : null;

            if (parent) {
                parent.children.push(category);
            } else {
                roots.push(category);
            }
        });

        return {
            categories: roots,
            pagination: {
                total: allCategories.length,
                page: 1,
                limit: allCategories.length,
                totalPages: 1,
            },
        };
    }

    return {
        categories,
        pagination: {
            total,
            page: pageNumber,
            limit: limitNumber,
            totalPages: Math.ceil(total / limitNumber),
        },
    };
};

export const getCategoryByIdService = async (categoryId) => {
    if (!mongoose.isValidObjectId(categoryId)) {
        throw new ApiError(400, "Invalid category ID");
    }

    const category = await Category.findById(categoryId)
        .populate("parentId", "name slug")
        .lean();

    if (!category) {
        throw new ApiError(404, "Category not found");
    }

    return category;
};

export const updateCategoryService = async (categoryId, payload, imageFile) => {
    if (!mongoose.isValidObjectId(categoryId)) {
        throw new ApiError(400, "Invalid category ID");
    }

    const category = await Category.findById(categoryId);

    if (!category) {
        throw new ApiError(404, "Category not found");
    }

    let uploadedImage = null;

    try {
        const updateData = {};

        if (payload.name !== undefined) {
            updateData.name = payload.name;
        }

        if (payload.slug !== undefined || payload.name !== undefined) {
            updateData.slug = await generateUniqueSlug(
                payload.slug || payload.name || category.name,
                categoryId
            );
        }

        if (payload.description !== undefined) {
            updateData.description = payload.description;
        }

        if (payload.isActive !== undefined) {
            updateData.isActive = payload.isActive;
        }

        if (Object.prototype.hasOwnProperty.call(payload, "parentId")) {
            updateData.parentId = await validateParent(
                payload.parentId,
                categoryId
            );
        }

        if (imageFile) {
            uploadedImage = await uploadCategoryImageToCloudinary(
                imageFile.buffer
            );

            updateData.imageUrl = uploadedImage.imageUrl;
            updateData.imagePublicId = uploadedImage.imagePublicId;
        } else if (payload.removeImage === true) {
            updateData.imageUrl = null;
            updateData.imagePublicId = null;
        }

        const oldImagePublicId = category.imagePublicId;

        const updatedCategory = await Category.findByIdAndUpdate(
            categoryId,
            { $set: updateData },
            {
                new: true,
                runValidators: true,
            }
        );

        // Delete the previous image only after the database update succeeds.
        if (
            oldImagePublicId &&
            (uploadedImage || payload.removeImage === true)
        ) {
            try {
                await deleteCategoryImageFromCloudinary(oldImagePublicId);
            } catch (error) {
                console.error("Old category image needs cleanup:", {
                    publicId: oldImagePublicId,
                    error: error.message,
                });
            }
        }

        return updatedCategory;
    } catch (error) {
        await cleanupUploadedImage(uploadedImage?.imagePublicId);

        if (error.code === 11000) {
            throw new ApiError(409, "Category slug already exists");
        }

        throw error;
    }
};

export const deleteCategoryService = async (categoryId) => {
    if (!mongoose.isValidObjectId(categoryId)) {
        throw new ApiError(400, "Invalid category ID");
    }

    const category = await Category.findById(categoryId);

    if (!category) {
        throw new ApiError(404, "Category not found");
    }

    const hasChildren = await Category.exists({ parentId: categoryId });

    if (hasChildren) {
        throw new ApiError(
            409,
            "Cannot delete this category because it has subcategories"
        );
    }

    if (category.postCount > 0) {
        throw new ApiError(
            409,
            "Cannot delete this category because it contains posts"
        );
    }

    await Category.findByIdAndDelete(categoryId);

    if (category.imagePublicId) {
        try {
            await deleteCategoryImageFromCloudinary(category.imagePublicId);
        } catch (error) {
            console.error("Deleted category image needs cleanup:", {
                publicId: category.imagePublicId,
                error: error.message,
            });
        }
    }

    return category;
};
