import mongoose from "mongoose";
import { Post } from "../models/post.model.js";
import { Category } from "../models/category.model.js";
import { Tag } from "../models/tag.model.js";
import { ApiError } from "../utils/ApiError.js";
import {
    uploadPostImageService,
    deletePostImageService,
} from "./postImage.service.js";

const slugify = (value) =>
    value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

const generateUniqueSlug = async (value, excludeId = null) => {
    const baseSlug = slugify(value);

    if (!baseSlug) {
        throw new ApiError(400, "A valid title or slug is required");
    }

    let slug = baseSlug;
    let counter = 2;

    while (true) {
        const query = { slug };

        if (excludeId) {
            query._id = { $ne: excludeId };
        }

        const existingPost = await Post.findOne(query).select("_id");

        if (!existingPost) return slug;

        slug = `${baseSlug}-${counter}`;
        counter += 1;
    }
};

const validateCategories = async (categoryIds, session) => {
    const uniqueIds = [...new Set(categoryIds.map(String))];

    if (uniqueIds.length !== categoryIds.length) {
        throw new ApiError(400, "Duplicate categories are not allowed");
    }

    const categories = await Category.find({
        _id: { $in: uniqueIds },
        isActive: true,
    })
        .select("_id")
        .session(session);

    if (categories.length !== uniqueIds.length) {
        throw new ApiError(
            400,
            "One or more selected categories do not exist or are inactive"
        );
    }

    return categories.map((category) => category._id);
};

const updateCategoryCounts = async (oldIds, newIds, session) => {
    const oldSet = new Set(oldIds.map(String));
    const newSet = new Set(newIds.map(String));

    const removedIds = [...oldSet].filter((id) => !newSet.has(id));
    const addedIds = [...newSet].filter((id) => !oldSet.has(id));

    if (removedIds.length) {
        await Category.updateMany(
            { _id: { $in: removedIds }, postCount: { $gt: 0 } },
            { $inc: { postCount: -1 } },
            { session }
        );
    }

    if (addedIds.length) {
        await Category.updateMany(
            { _id: { $in: addedIds } },
            { $inc: { postCount: 1 } },
            { session }
        );
    }
};

const validatePostTags = async (tagIds, session = null) => {
    if (tagIds !== undefined && tagIds !== null && !Array.isArray(tagIds)) {
        throw new ApiError(400, "Tags must be an array of tag IDs");
    }

    const ids = tagIds || [];

    if (ids.length > 10) {
        throw new ApiError(400, "A post can have a maximum of 10 tags");
    }

    const uniqueIds = [...new Set(ids.map(String))];

    if (uniqueIds.length !== ids.length) {
        throw new ApiError(400, "Duplicate tags are not allowed");
    }

    if (uniqueIds.length === 0) return [];

    if (!uniqueIds.every((id) => mongoose.isValidObjectId(id))) {
        throw new ApiError(400, "One or more tag IDs are invalid");
    }

    const query = Tag.find({
        _id: { $in: uniqueIds },
        isActive: true,
    }).select("_id");

    if (session) query.session(session);

    const tags = await query;

    if (tags.length !== uniqueIds.length) {
        throw new ApiError(
            400,
            "One or more selected tags do not exist or are inactive"
        );
    }

    return tags.map((tag) => tag._id);
};

const updateTagCounts = async (oldIds, newIds, session) => {
    const oldSet = new Set((oldIds || []).map(String));
    const newSet = new Set((newIds || []).map(String));

    const removedIds = [...oldSet].filter((id) => !newSet.has(id));
    const addedIds = [...newSet].filter((id) => !oldSet.has(id));

    if (removedIds.length) {
        await Tag.updateMany(
            { _id: { $in: removedIds }, postCount: { $gt: 0 } },
            { $inc: { postCount: -1 } },
            { session }
        );
    }

    if (addedIds.length) {
        await Tag.updateMany(
            { _id: { $in: addedIds } },
            { $inc: { postCount: 1 } },
            { session }
        );
    }
};

const normalizeScheduledAt = (value) => {
    if (!value) return null;

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        throw new ApiError(400, "Invalid scheduled date");
    }

    return date;
};

export const createPostService = async (payload, file, authorId) => {
    if (!mongoose.isValidObjectId(authorId)) {
        throw new ApiError(401, "Invalid authenticated admin");
    }

    const session = await mongoose.startSession();
    let uploadedImage = null;

    try {
        const slug = await generateUniqueSlug(payload.slug || payload.title);
        uploadedImage = await uploadPostImageService(file);

        let createdPost;

        await session.withTransaction(async () => {
            const categoryIds = await validateCategories(
                payload.categories,
                session
            );
            const tagIds = await validatePostTags(payload.tags, session);

            const status = payload.status || "draft";
            const scheduledAt = normalizeScheduledAt(payload.scheduledAt);

            if (
                status === "scheduled" &&
                (!scheduledAt || scheduledAt <= new Date())
            ) {
                throw new ApiError(400, "Scheduled date must be in the future");
            }

            const publishedAt = status === "published" ? new Date() : null;

            const [post] = await Post.create(
                [
                    {
                        ...payload,
                        slug,
                        categories: categoryIds,
                        tags: tagIds,
                        author: authorId,
                        status,
                        scheduledAt:
                            status === "scheduled" ? scheduledAt : null,
                        publishedAt,
                        featuredImage: uploadedImage?.featuredImage || null,
                        imagePublicId: uploadedImage?.imagePublicId || null,
                    },
                ],
                { session }
            );

            await updateCategoryCounts([], categoryIds, session);
            await updateTagCounts([], tagIds, session);
            createdPost = post;
        });

        return createdPost;
    } catch (error) {
        if (uploadedImage?.imagePublicId) {
            await deletePostImageService(uploadedImage.imagePublicId).catch(
                () => {}
            );
        }

        if (error.code === 11000) {
            throw new ApiError(409, "A post with this slug already exists");
        }

        throw error;
    } finally {
        await session.endSession();
    }
};

export const getPostsService = async (query) => {
    const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
    const limit = Math.min(
        100,
        Math.max(1, Number.parseInt(query.limit, 10) || 10)
    );

    const filter = {};

    if (
        query.status &&
        ["draft", "published", "scheduled"].includes(query.status)
    ) {
        filter.status = query.status;
    }

    if (query.categoryId) {
        if (!mongoose.isValidObjectId(query.categoryId)) {
            throw new ApiError(400, "Invalid category ID");
        }

        filter.categories = query.categoryId;
    }

    if (query.tagId) {
        if (!mongoose.isValidObjectId(query.tagId)) {
            throw new ApiError(400, "Invalid tag ID");
        }

        filter.tags = query.tagId;
    }

    if (query.isFeatured === "true") filter.isFeatured = true;
    if (query.isFeatured === "false") filter.isFeatured = false;

    if (query.search?.trim()) {
        filter.$or = [
            { title: { $regex: query.search.trim(), $options: "i" } },
            { excerpt: { $regex: query.search.trim(), $options: "i" } },
        ];
    }

    const [posts, total] = await Promise.all([
        Post.find(filter)
            .populate("categories", "name slug")
            .populate("tags", "name slug color")
            .populate("author", "name email")
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit),
        Post.countDocuments(filter),
    ]);

    return {
        posts,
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

export const getPostByIdService = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        throw new ApiError(400, "Invalid post ID");
    }

    const post = await Post.findById(id)
        .populate("categories", "name slug")
        .populate("tags", "name slug color")
        .populate("author", "name email");

    if (!post) throw new ApiError(404, "Post not found");

    return post;
};

export const updatePostService = async (id, payload, file) => {
    if (!mongoose.isValidObjectId(id)) {
        throw new ApiError(400, "Invalid post ID");
    }

    const session = await mongoose.startSession();
    let uploadedImage = null;
    let oldImagePublicId = null;

    try {
        uploadedImage = await uploadPostImageService(file);

        let updatedPost;

        await session.withTransaction(async () => {
            const post = await Post.findById(id).session(session);

            if (!post) throw new ApiError(404, "Post not found");

            oldImagePublicId = post.imagePublicId;

            const oldCategoryIds = post.categories.map(String);
            const oldTagIds = (post.tags || []).map((tag) =>
                String(tag?._id || tag)
            );

            if (payload.title !== undefined) post.title = payload.title;

            if (payload.slug !== undefined || payload.title !== undefined) {
                post.slug = await generateUniqueSlug(
                    payload.slug || payload.title || post.title,
                    id
                );
            }

            const simpleFields = [
                "excerpt",
                "content",
                "isFeatured",
                "metaTitle",
                "metaDescription",
            ];

            for (const field of simpleFields) {
                if (payload[field] !== undefined) {
                    post[field] = payload[field];
                }
            }

            if (payload.categories !== undefined) {
                const categoryIds = await validateCategories(
                    payload.categories,
                    session
                );

                await updateCategoryCounts(
                    oldCategoryIds,
                    categoryIds,
                    session
                );

                post.categories = categoryIds;
            }

            if (payload.tags !== undefined) {
                const tagIds = await validatePostTags(payload.tags, session);

                await updateTagCounts(oldTagIds, tagIds, session);

                post.tags = tagIds;
            }

            if (payload.status !== undefined) {
                post.status = payload.status;

                if (payload.status === "published") {
                    post.publishedAt = post.publishedAt || new Date();
                    post.scheduledAt = null;
                } else if (payload.status === "scheduled") {
                    const scheduledAt = normalizeScheduledAt(
                        payload.scheduledAt
                    );

                    if (!scheduledAt || scheduledAt <= new Date()) {
                        throw new ApiError(
                            400,
                            "Scheduled date must be in the future"
                        );
                    }

                    post.scheduledAt = scheduledAt;
                    post.publishedAt = null;
                } else {
                    post.scheduledAt = null;
                    post.publishedAt = null;
                }
            } else if (payload.scheduledAt !== undefined) {
                post.scheduledAt = normalizeScheduledAt(payload.scheduledAt);
            }

            if (uploadedImage) {
                post.featuredImage = uploadedImage.featuredImage;
                post.imagePublicId = uploadedImage.imagePublicId;
            } else if (payload.removeImage === true) {
                post.featuredImage = null;
                post.imagePublicId = null;
            }

            await post.save({ session });
            updatedPost = post;
        });

        if (
            oldImagePublicId &&
            (uploadedImage || payload.removeImage === true)
        ) {
            await deletePostImageService(oldImagePublicId).catch((error) => {
                console.error("Old post image cleanup failed:", error.message);
            });
        }

        return updatedPost;
    } catch (error) {
        if (uploadedImage?.imagePublicId) {
            await deletePostImageService(uploadedImage.imagePublicId).catch(
                () => {}
            );
        }

        if (error.code === 11000) {
            throw new ApiError(409, "A post with this slug already exists");
        }

        throw error;
    } finally {
        await session.endSession();
    }
};

export const deletePostService = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        throw new ApiError(400, "Invalid post ID");
    }

    const session = await mongoose.startSession();
    let deletedPost;

    try {
        await session.withTransaction(async () => {
            const post = await Post.findById(id).session(session);

            if (!post) throw new ApiError(404, "Post not found");

            await updateCategoryCounts(
                post.categories.map(String),
                [],
                session
            );
            await updateTagCounts(
                (post.tags || []).map((tag) => String(tag?._id || tag)),
                [],
                session
            );

            await post.deleteOne({ session });
            deletedPost = post;
        });

        if (deletedPost.imagePublicId) {
            await deletePostImageService(deletedPost.imagePublicId).catch(
                (error) => {
                    console.error(
                        "Deleted post image cleanup failed:",
                        error.message
                    );
                }
            );
        }

        return deletedPost;
    } finally {
        await session.endSession();
    }
};

export const publishPostService = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        throw new ApiError(400, "Invalid post ID");
    }

    const post = await Post.findById(id);

    if (!post) throw new ApiError(404, "Post not found");

    post.status = "published";
    post.publishedAt = new Date();
    post.scheduledAt = null;

    await post.save();

    return post;
};

export const unpublishPostService = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        throw new ApiError(400, "Invalid post ID");
    }

    const post = await Post.findById(id);

    if (!post) throw new ApiError(404, "Post not found");

    post.status = "draft";
    post.publishedAt = null;
    post.scheduledAt = null;

    await post.save();

    return post;
};
