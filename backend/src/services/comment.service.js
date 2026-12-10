import mongoose from "mongoose";

import {Comment} from "../models/comment.model.js";
import {Post} from "../models/post.model.js";
import {ApiError} from "../utils/ApiError.js";

const validateCommentId = (id) => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid comment ID.");
    }
};

// Create public comment
export const createCommentService = async (payload) => {
    const post = await Post.findOne({
        _id: payload.postId,
        status: "published",
    }).select("_id");

    if (!post) {
        throw new ApiError(404, "Published post not found.");
    }

    if (payload.parentId) {
        const parentComment = await Comment.findOne({
            _id: payload.parentId,
            postId: payload.postId,
            status: "approved",
        }).select("_id");

        if (!parentComment) {
            throw new ApiError(
                404,
                "Parent comment not found or not available."
            );
        }
    }

    const comment = await Comment.create({
        ...payload,
        status: "pending",
        isAdminReply: false,
        author: null,
    });

    return comment;
};

// Get all comments for Admin
export const getCommentsService = async (query) => {
    const { page = 1, limit = 10, search, status, postId } = query;

    const filter = {};

    if (status) {
        filter.status = status;
    }

    if (postId) {
        filter.postId = postId;
    }

    if (search) {
        const searchRegex = new RegExp(
            search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
            "i"
        );

        filter.$or = [
            { name: searchRegex },
            { email: searchRegex },
            { content: searchRegex },
        ];
    }

    const skip = (page - 1) * limit;

    const [comments, total] = await Promise.all([
        Comment.find(filter)
            .select("+email")
            .populate("postId", "title slug")
            .populate("author", "name email")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .lean(),

        Comment.countDocuments(filter),
    ]);

    return {
        comments,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        },
    };
};

// Get comment by ID
export const getCommentByIdService = async (id) => {
    validateCommentId(id);

    const comment = await Comment.findById(id)
        .select("+email")
        .populate("postId", "title slug")
        .populate("author", "name email")
        .populate("parentId", "name content status")
        .lean();

    if (!comment) {
        throw new ApiError(404, "Comment not found.");
    }

    return comment;
};

// Update comment moderation status
export const updateCommentStatusService = async (id, status) => {
    validateCommentId(id);

    const comment = await Comment.findById(id);

    if (!comment) {
        throw new ApiError(404, "Comment not found.");
    }

    if (comment.isAdminReply) {
        throw new ApiError(
            400,
            "Admin replies cannot be moderated through this action."
        );
    }

    comment.status = status;

    await comment.save();

    return comment;
};

// Create Admin reply
export const createCommentReplyService = async (id, content, adminId) => {
    validateCommentId(id);

    if (!mongoose.Types.ObjectId.isValid(adminId)) {
        throw new ApiError(400, "Invalid admin ID.");
    }

    const parentComment = await Comment.findById(id);

    if (!parentComment) {
        throw new ApiError(404, "Comment not found.");
    }

    if (parentComment.status !== "approved") {
        throw new ApiError(
            400,
            "Only approved comments can receive an admin reply."
        );
    }

    const reply = await Comment.create({
        postId: parentComment.postId,
        parentId: parentComment._id,
        name: "Admin",
        email: "",
        content,
        status: "approved",
        isAdminReply: true,
        author: adminId,
    });

    return reply;
};

// Delete comment and its replies
export const deleteCommentService = async (id) => {
    validateCommentId(id);

    const comment = await Comment.findById(id);

    if (!comment) {
        throw new ApiError(404, "Comment not found.");
    }

    // Collect the parent comment and all nested replies.
    const commentIds = [comment._id];
    const visitedIds = new Set([comment._id.toString()]);

    let currentIds = [comment._id];

    while (currentIds.length > 0) {
        const replies = await Comment.find({
            parentId: { $in: currentIds },
        })
            .select("_id")
            .lean();

        const nextIds = [];

        for (const reply of replies) {
            const replyId = reply._id.toString();

            if (!visitedIds.has(replyId)) {
                visitedIds.add(replyId);
                commentIds.push(reply._id);
                nextIds.push(reply._id);
            }
        }

        currentIds = nextIds;
    }

    await Comment.deleteMany({
        _id: { $in: commentIds },
    });

    return comment;
};


export const getPublicCommentsService = async (postId, query) => {
    if (!mongoose.Types.ObjectId.isValid(postId)) {
        throw new ApiError(400, "Invalid post ID.");
    }

    const post = await Post.findOne({
        _id: postId,
        status: "published",
    }).select("_id");

    if (!post) {
        throw new ApiError(404, "Published post not found.");
    }

    const { page = 1, limit = 20 } = query;
    const skip = (page - 1) * limit;

    const filter = {
        postId,
        status: "approved",
    };

    const [comments, total] = await Promise.all([
        Comment.find(filter)
            .select("name content parentId isAdminReply createdAt")
            .populate("author", "name")
            .sort({ createdAt: 1 })
            .skip(skip)
            .limit(limit)
            .lean(),

        Comment.countDocuments(filter),
    ]);

    return {
        comments,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        },
    };
};
