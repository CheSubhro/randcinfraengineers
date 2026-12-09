import {
    createTagService,
    getTagsService,
    getTagByIdService,
    updateTagService,
    deleteTagService,
} from "../services/tag.service.js";
import { createTagSchema, updateTagSchema } from "../schemas/tag.schema.js";
import { asyncHandler } from "../utils/AsyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import HttpStatus from "../utils/HttpStatus.js";
import { ApiResponse } from "../utils/ApiResponse.js";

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

// CREATE TAG
const createTag = asyncHandler(async (req, res) => {
    const payload = validatePayload(createTagSchema, req.body);
    const tag = await createTagService(payload);

    return res
        .status(HttpStatus.CREATED)
        .json(
            new ApiResponse(HttpStatus.CREATED, tag, "Tag created successfully")
        );
});

// GET ALL TAGS
const getTags = asyncHandler(async (req, res) => {
    const result = await getTagsService(req.query);

    return res.status(HttpStatus.OK).json({
        statusCode: HttpStatus.OK,
        success: true,
        message: "Tags fetched successfully",
        data: result.tags,
        pagination: result.pagination,
    });
});

// GET SINGLE TAG BY ID
const getTagById = asyncHandler(async (req, res) => {
    const tag = await getTagByIdService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(new ApiResponse(HttpStatus.OK, tag, "Tag fetched successfully"));
});

// UPDATE TAG
const updateTag = asyncHandler(async (req, res) => {
    const payload = validatePayload(updateTagSchema, req.body);
    const tag = await updateTagService(req.params.id, payload);

    return res
        .status(HttpStatus.OK)
        .json(new ApiResponse(HttpStatus.OK, tag, "Tag updated successfully"));
});

// DELETE TAG
const deleteTag = asyncHandler(async (req, res) => {
    await deleteTagService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(new ApiResponse(HttpStatus.OK, null, "Tag deleted successfully"));
});

export { createTag, getTags, getTagById, updateTag, deleteTag };
