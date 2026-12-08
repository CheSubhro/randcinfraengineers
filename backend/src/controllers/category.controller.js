
import {
    createCategoryService,
    getCategoriesService,
    getCategoryByIdService,
    updateCategoryService,
    deleteCategoryService,
} from "../services/category.service.js";
import {
    createCategorySchema,
    updateCategorySchema,
} from "../schemas/category.schema.js";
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

// CREATE CATEGORY
const createCategory = asyncHandler(async (req, res) => {
    const payload = validatePayload(createCategorySchema, req.body);

    const category = await createCategoryService(payload, req.file);

    return res
        .status(HttpStatus.CREATED)
        .json(
            new ApiResponse(
                HttpStatus.CREATED,
                category,
                "Category created successfully"
            )
        );
});

// GET ALL CATEGORIES
const getCategories = asyncHandler(async (req, res) => {
    const result = await getCategoriesService(req.query);

    return res.status(HttpStatus.OK).json({
        statusCode: HttpStatus.OK,
        success: true,
        message: "Categories fetched successfully",
        data: result.categories,
        pagination: result.pagination,
    });
});

// GET SINGLE CATEGORY BY ID
const getCategoryById = asyncHandler(async (req, res) => {
    const category = await getCategoryByIdService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                category,
                "Category fetched successfully"
            )
        );
});

// UPDATE CATEGORY
const updateCategory = asyncHandler(async (req, res) => {
    const payload = validatePayload(updateCategorySchema, req.body);

    const category = await updateCategoryService(
        req.params.id,
        payload,
        req.file
    );

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                category,
                "Category updated successfully"
            )
        );
});

// DELETE CATEGORY
const deleteCategory = asyncHandler(async (req, res) => {
    await deleteCategoryService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                null,
                "Category deleted successfully"
            )
        );
});

export {
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
};