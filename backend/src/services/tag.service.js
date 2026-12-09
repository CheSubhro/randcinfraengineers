import mongoose from "mongoose";
import {Tag} from "../models/tag.model.js";
import {ApiError} from "../utils/ApiError.js";

const normalizeName = (name) => name.trim().replace(/\s+/g, " ").toLowerCase();

const slugify = (value) =>
    value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

const generateUniqueSlug = async (value, excludeId = null) => {
    const baseSlug = slugify(value);

    if (!baseSlug) {
        throw new ApiError(400, "Please provide a valid English slug");
    }

    let slug = baseSlug;
    let counter = 2;

    while (true) {
        const query = { slug };

        if (excludeId) {
            query._id = { $ne: excludeId };
        }

        const exists = await Tag.exists(query);

        if (!exists) return slug;

        slug = `${baseSlug}-${counter++}`;
    }
};

export const createTagService = async (payload) => {
    const name = payload.name.trim().replace(/\s+/g, " ");
    const nameNormalized = normalizeName(name);

    const existing = await Tag.findOne({ nameNormalized }).select(
        "+nameNormalized"
    );

    if (existing) {
        throw new ApiError(409, "A tag with this name already exists");
    }

    const slug = payload.slug?.trim()
        ? await generateUniqueSlug(payload.slug)
        : await generateUniqueSlug(name);

    return Tag.create({
        ...payload,
        name,
        nameNormalized,
        slug,
    });
};

export const getTagsService = async (query = {}) => {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 20));
    const skip = (page - 1) * limit;

    const filter = {};

    if (query.search?.trim()) {
        const search = query.search.trim();
        filter.$or = [
            { name: { $regex: search, $options: "i" } },
            { slug: { $regex: search, $options: "i" } },
        ];
    }

    if (query.isActive === "true") filter.isActive = true;
    if (query.isActive === "false") filter.isActive = false;

    const [tags, total] = await Promise.all([
        Tag.find(filter).sort({ name: 1 }).skip(skip).limit(limit),
        Tag.countDocuments(filter),
    ]);

    return {
        tags,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};

export const getTagByIdService = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        throw new ApiError(400, "Invalid tag ID");
    }

    const tag = await Tag.findById(id);

    if (!tag) throw new ApiError(404, "Tag not found");

    return tag;
};

export const updateTagService = async (id, payload) => {
    if (!mongoose.isValidObjectId(id)) {
        throw new ApiError(400, "Invalid tag ID");
    }

    const tag = await Tag.findById(id).select("+nameNormalized");

    if (!tag) throw new ApiError(404, "Tag not found");

    if (payload.name) {
        const name = payload.name.trim().replace(/\s+/g, " ");
        const nameNormalized = normalizeName(name);

        const duplicate = await Tag.findOne({
            nameNormalized,
            _id: { $ne: tag._id },
        });

        if (duplicate) {
            throw new ApiError(409, "A tag with this name already exists");
        }

        tag.name = name;
        tag.nameNormalized = nameNormalized;
    }

    if (payload.slug !== undefined) {
        tag.slug = await generateUniqueSlug(payload.slug || tag.name, tag._id);
    } else if (payload.name) {
        tag.slug = await generateUniqueSlug(tag.name, tag._id);
    }

    if (payload.description !== undefined) {
        tag.description = payload.description;
    }

    if (payload.color !== undefined) {
        tag.color = payload.color;
    }

    if (payload.isActive !== undefined) {
        tag.isActive = payload.isActive;
    }

    await tag.save();

    return tag;
};

export const deleteTagService = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        throw new ApiError(400, "Invalid tag ID");
    }

    const tag = await Tag.findById(id);

    if (!tag) throw new ApiError(404, "Tag not found");

    if (tag.postCount > 0) {
        throw new ApiError(
            409,
            "This tag is being used by posts. Remove it from those posts before deleting."
        );
    }

    await tag.deleteOne();

    return true;
};
