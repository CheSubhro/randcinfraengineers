import {
    createCommentService,
    getCommentsService,
    getCommentByIdService,
    updateCommentStatusService,
    createCommentReplyService,
    deleteCommentService,
    getPublicCommentsService,
} from "../services/comment.service.js";
import {
    createCommentSchema,
    updateCommentStatusSchema,
    createCommentReplySchema,
    commentQuerySchema,
    publicCommentQuerySchema,
} from "../schemas/comment.schema.js";
import { asyncHandler } from "../utils/AsyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import HttpStatus from "../utils/HttpStatus.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const validatePayload = (schema, payload) => {
    const result = schema.safeParse(payload);

    if (!result.success) {
        const message = result.error.issues
            .map((issue) => issue.message)
            .join(", ");

        throw new ApiError(HttpStatus.BAD_REQUEST, message);
    }

    return result.data;
};

// PUBLIC: CREATE COMMENT
const createComment = asyncHandler(async (req, res) => {
    const payload = validatePayload(createCommentSchema, req.body);
    const comment = await createCommentService(payload);

    return res.status(HttpStatus.CREATED).json(
        new ApiResponse(
            HttpStatus.CREATED,
            {
                id: comment.id ?? comment._id,
                postId: comment.postId,
                parentId: comment.parentId,
                name: comment.name,
                content: comment.content,
                status: comment.status,
                createdAt: comment.createdAt,
            },
            "Comment submitted successfully. It is awaiting moderation"
        )
    );
});

// ADMIN: GET ALL COMMENTS
const getComments = asyncHandler(async (req, res) => {
    const query = validatePayload(commentQuerySchema, req.query);
    const result = await getCommentsService(query);

    return res.status(HttpStatus.OK).json({
        statusCode: HttpStatus.OK,
        success: true,
        message: "Comments fetched successfully",
        data: result.comments,
        pagination: result.pagination,
    });
});

// ADMIN: GET COMMENT BY ID
const getCommentById = asyncHandler(async (req, res) => {
    const comment = await getCommentByIdService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                comment,
                "Comment fetched successfully"
            )
        );
});

// ADMIN: UPDATE COMMENT STATUS
const updateCommentStatus = asyncHandler(async (req, res) => {
    const payload = validatePayload(updateCommentStatusSchema, req.body);
    const comment = await updateCommentStatusService(
        req.params.id,
        payload.status
    );

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                comment,
                "Comment status updated successfully"
            )
        );
});

// ADMIN: REPLY TO COMMENT
const createCommentReply = asyncHandler(async (req, res) => {
    const payload = validatePayload(createCommentReplySchema, req.body);
    const reply = await createCommentReplyService(
        req.params.id,
        payload.content,
        req.admin._id
    );

    return res
        .status(HttpStatus.CREATED)
        .json(
            new ApiResponse(
                HttpStatus.CREATED,
                reply,
                "Admin reply created successfully"
            )
        );
});

// ADMIN: DELETE COMMENT
const deleteComment = asyncHandler(async (req, res) => {
    await deleteCommentService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                null,
                "Comment and its replies deleted successfully"
            )
        );
});


const getPublicComments = asyncHandler(async (req, res) => {
    const query = validatePayload(publicCommentQuerySchema, req.query);

    const result = await getPublicCommentsService(req.params.postId, query);

    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                result,
                "Approved comments fetched successfully."
            )
        );
});


export {
    createComment,
    getComments,
    getCommentById,
    updateCommentStatus,
    createCommentReply,
    deleteComment,
    getPublicComments,
};
