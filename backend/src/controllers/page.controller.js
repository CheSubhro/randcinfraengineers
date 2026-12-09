import {
    createPageService,
    getPagesService,
    getPageByIdService,
    updatePageService,
    deletePageService,
    publishPageService,
    unpublishPageService,
    getPublicPagesService,
    getPublicPageBySlugService,
} from "../services/page.service.js";
import { uploadPageImageService } from "../services/pageImage.service.js";
import { createPageSchema, updatePageSchema } from "../schemas/page.schema.js";
import { asyncHandler } from "../utils/AsyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import HttpStatus from "../utils/HttpStatus.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const parseMultipartBody = (body) => {
    const parsed = { ...body };

    if (typeof parsed.content === "string") {
        try {
            parsed.content = JSON.parse(parsed.content);
        } catch {
            throw new ApiError(
                HttpStatus.BAD_REQUEST,
                "Invalid content format"
            );
        }
    }

    const booleanFields = ["removeImage"];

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

// CREATE PAGE
const createPage = asyncHandler(async (req, res) => {
    console.log("Authenticated Admin:", req.admin);
    console.log("Admin ID:", req.admin?._id);

    const page = await createPageService(req.body, req.admin?._id);

    return res.status(201).json({
        success: true,
        message: "Page created successfully.",
        data: page,
    });
});

// GET ALL PAGES (ADMIN)
const getPages = asyncHandler(async (req, res) => {
    const result = await getPagesService(req.query);

    return res.status(HttpStatus.OK).json({
        statusCode: HttpStatus.OK,
        success: true,
        message: "Pages fetched successfully",
        data: result.pages,
        pagination: result.pagination,
    });
});

// GET SINGLE PAGE BY ID (ADMIN)
const getPageById = asyncHandler(async (req, res) => {
    const page = await getPageByIdService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(HttpStatus.OK, page, "Page fetched successfully")
        );
});

// UPDATE PAGE
const updatePage = asyncHandler(async (req, res) => {
    const body = parseMultipartBody(req.body);
    const payload = validatePayload(updatePageSchema, body);

    const page = await updatePageService(req.params.id, payload, req.file);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(HttpStatus.OK, page, "Page updated successfully")
        );
});

// DELETE PAGE
const deletePage = asyncHandler(async (req, res) => {
    await deletePageService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(HttpStatus.OK, null, "Page deleted successfully")
        );
});

// PUBLISH PAGE
const publishPage = asyncHandler(async (req, res) => {
    const page = await publishPageService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(HttpStatus.OK, page, "Page published successfully")
        );
});

// UNPUBLISH PAGE
const unpublishPage = asyncHandler(async (req, res) => {
    const page = await unpublishPageService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                page,
                "Page moved to draft successfully"
            )
        );
});

// GET PUBLISHED PAGES (PUBLIC)
const getPublicPages = asyncHandler(async (req, res) => {
    const result = await getPublicPagesService(req.query);

    return res.status(HttpStatus.OK).json({
        statusCode: HttpStatus.OK,
        success: true,
        message: "Published pages fetched successfully",
        data: result.pages,
        pagination: result.pagination,
    });
});

// GET PUBLISHED PAGE BY SLUG (PUBLIC)
const getPublicPageBySlug = asyncHandler(async (req, res) => {
    const page = await getPublicPageBySlugService(req.params.slug);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                page,
                "Published page fetched successfully"
            )
        );
});

// Upload Page Featured or Inline Image
const uploadPageImage = asyncHandler(async (req, res) => {
    const image = await uploadPageImageService(req.file, req.params.type);

    return res.status(201).json({
        success: true,
        message: "Page image uploaded successfully.",
        data: {
            image,
        },
    });
});

export {
    createPage,
    getPages,
    getPageById,
    updatePage,
    deletePage,
    publishPage,
    unpublishPage,
    getPublicPages,
    getPublicPageBySlug,
    uploadPageImage,
};
