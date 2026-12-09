import {
    createPostService,
    getPostsService,
    getPostByIdService,
    updatePostService,
    deletePostService,
    publishPostService,
    unpublishPostService,
} from "../services/post.service.js";
import { createPostSchema, updatePostSchema } from "../schemas/post.schema.js";
import { asyncHandler } from "../utils/AsyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import HttpStatus from "../utils/HttpStatus.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const parseMultipartBody = (body) => {
    const parsed = { ...body };

    const jsonFields = ["categories", "content"];

    for (const field of jsonFields) {
        if (typeof parsed[field] === "string") {
            try {
                parsed[field] = JSON.parse(parsed[field]);
            } catch {
                throw new ApiError(
                    HttpStatus.BAD_REQUEST,
                    `Invalid ${field} format`
                );
            }
        }
    }

    if (typeof parsed.tags === "string") {
        try {
            parsed.tags = JSON.parse(parsed.tags);
        } catch {
            throw new ApiError(HttpStatus.BAD_REQUEST, "Invalid tags format");
        }
    }

    const booleanFields = ["isFeatured", "removeImage"];

    for (const field of booleanFields) {
        if (parsed[field] === "true") parsed[field] = true;
        if (parsed[field] === "false") parsed[field] = false;
    }

    return parsed;
};

const validatePayload = (schema, body) => {
    const result = schema.safeParse(body);

    if (!result.success) {
        const message = result.error.issues
            .map((issue) => issue.message)
            .join(", ");

        throw new ApiError(HttpStatus.BAD_REQUEST, message);
    }

    return result.data;
};

// CREATE POST
const createPost = asyncHandler(async (req, res) => {
    if (!req.admin?._id) {
        throw new ApiError(401, "Unauthorized admin access");
    }

    const body = parseMultipartBody(req.body);
    const payload = validatePayload(createPostSchema, body);

    const post = await createPostService(payload, req.file, req.admin._id);

    return res
        .status(HttpStatus.CREATED)
        .json(
            new ApiResponse(
                HttpStatus.CREATED,
                post,
                "Post created successfully"
            )
        );
});

// GET ALL POSTS
const getPosts = asyncHandler(async (req, res) => {
    const result = await getPostsService(req.query);

    return res.status(HttpStatus.OK).json({
        statusCode: HttpStatus.OK,
        success: true,
        message: "Posts fetched successfully",
        data: result.posts,
        pagination: result.pagination,
    });
});

// GET SINGLE POST BY ID
const getPostById = asyncHandler(async (req, res) => {
    const post = await getPostByIdService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(HttpStatus.OK, post, "Post fetched successfully")
        );
});

// UPDATE POST
const updatePost = asyncHandler(async (req, res) => {
    const body = parseMultipartBody(req.body);
    const payload = validatePayload(updatePostSchema, body);

    const post = await updatePostService(req.params.id, payload, req.file);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(HttpStatus.OK, post, "Post updated successfully")
        );
});

// DELETE POST
const deletePost = asyncHandler(async (req, res) => {
    await deletePostService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(HttpStatus.OK, null, "Post deleted successfully")
        );
});

// PUBLISH POST
const publishPost = asyncHandler(async (req, res) => {
    const post = await publishPostService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(HttpStatus.OK, post, "Post published successfully")
        );
});

// UNPUBLISH POST
const unpublishPost = asyncHandler(async (req, res) => {
    const post = await unpublishPostService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                post,
                "Post moved to draft successfully"
            )
        );
});

export {
    createPost,
    getPosts,
    getPostById,
    updatePost,
    deletePost,
    publishPost,
    unpublishPost,
};
