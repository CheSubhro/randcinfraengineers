
import {
    createJobOpeningService,
    getJobOpeningsService,
    getJobOpeningByIdService,
    updateJobOpeningService,
    deleteJobOpeningService,
    publishJobOpeningService,
    closeJobOpeningService,
    getPublicJobOpeningsService,
    getPublicJobOpeningBySlugService,
} from "../services/jobOpening.service.js";
import {
    createJobOpeningSchema,
    updateJobOpeningSchema,
} from "../schemas/jobOpening.schema.js";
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

// CREATE JOB OPENING
const createJobOpening = asyncHandler(async (req, res) => {
    const payload = validatePayload(createJobOpeningSchema, req.body);
    const job = await createJobOpeningService(payload, req.admin._id);

    return res
        .status(HttpStatus.CREATED)
        .json(
            new ApiResponse(
                HttpStatus.CREATED,
                job,
                "Job opening created successfully"
            )
        );
});

// GET ALL JOB OPENINGS (ADMIN)
const getJobOpenings = asyncHandler(async (req, res) => {
    const result = await getJobOpeningsService(req.query);

    return res.status(HttpStatus.OK).json({
        statusCode: HttpStatus.OK,
        success: true,
        message: "Job openings fetched successfully",
        data: result.jobs,
        pagination: result.pagination,
    });
});

// GET SINGLE JOB OPENING (ADMIN)
const getJobOpeningById = asyncHandler(async (req, res) => {
    const job = await getJobOpeningByIdService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                job,
                "Job opening fetched successfully"
            )
        );
});

// UPDATE JOB OPENING
const updateJobOpening = asyncHandler(async (req, res) => {
    const payload = validatePayload(updateJobOpeningSchema, req.body);
    const job = await updateJobOpeningService(req.params.id, payload);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                job,
                "Job opening updated successfully"
            )
        );
});

// DELETE JOB OPENING
const deleteJobOpening = asyncHandler(async (req, res) => {
    await deleteJobOpeningService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                null,
                "Job opening deleted successfully"
            )
        );
});

// PUBLISH JOB OPENING
const publishJobOpening = asyncHandler(async (req, res) => {
    const job = await publishJobOpeningService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                job,
                "Job opening published successfully"
            )
        );
});

// CLOSE JOB OPENING
const closeJobOpening = asyncHandler(async (req, res) => {
    const job = await closeJobOpeningService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                job,
                "Job opening closed successfully"
            )
        );
});

// GET PUBLIC JOB OPENINGS
const getPublicJobOpenings = asyncHandler(async (req, res) => {
    const result = await getPublicJobOpeningsService(req.query);

    return res.status(HttpStatus.OK).json({
        statusCode: HttpStatus.OK,
        success: true,
        message: "Published job openings fetched successfully",
        data: result.jobs,
        pagination: result.pagination,
    });
});

// GET PUBLIC JOB DETAILS
const getPublicJobOpeningBySlug = asyncHandler(async (req, res) => {
    const job = await getPublicJobOpeningBySlugService(req.params.slug);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                job,
                "Job details fetched successfully"
            )
        );
});

export {
    createJobOpening,
    getJobOpenings,
    getJobOpeningById,
    updateJobOpening,
    deleteJobOpening,
    publishJobOpening,
    closeJobOpening,
    getPublicJobOpenings,
    getPublicJobOpeningBySlug,
};