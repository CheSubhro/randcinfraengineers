import {
    createJobApplicationService,
    getJobApplicationsService,
    getJobApplicationByIdService,
    updateJobApplicationStatusService,
    updateJobApplicationNotesService,
    deleteJobApplicationService,
    getJobApplicationResumeUrlService
} from "../services/jobApplication.service.js";
import {
    createJobApplicationSchema,
    updateJobApplicationStatusSchema,
    updateJobApplicationNotesSchema,
} from "../schemas/jobApplication.schema.js";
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

// PUBLIC: SUBMIT APPLICATION
const createJobApplication = asyncHandler(async (req, res) => {
    const payload = validatePayload(createJobApplicationSchema, req.body);
    const application = await createJobApplicationService(payload, req.file);

    return res.status(HttpStatus.CREATED).json(
        new ApiResponse(
            HttpStatus.CREATED,
            {
                _id: application._id,
                applicantName: application.applicantName,
                email: application.email,
                status: application.status,
                createdAt: application.createdAt,
            },
            "Job application submitted successfully"
        )
    );
});

// ADMIN: GET APPLICATION LIST
const getJobApplications = asyncHandler(async (req, res) => {
    const result = await getJobApplicationsService(req.query);

    return res.status(HttpStatus.OK).json({
        statusCode: HttpStatus.OK,
        success: true,
        message: "Job applications fetched successfully",
        data: result.applications,
        pagination: result.pagination,
    });
});

// ADMIN: GET APPLICATION DETAILS
const getJobApplicationById = asyncHandler(async (req, res) => {
    const application = await getJobApplicationByIdService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                application,
                "Job application fetched successfully"
            )
        );
});

// ADMIN: UPDATE APPLICATION STATUS
const updateJobApplicationStatus = asyncHandler(async (req, res) => {
    const payload = validatePayload(updateJobApplicationStatusSchema, req.body);
    const application = await updateJobApplicationStatusService(
        req.params.id,
        payload.status,
        req.admin._id
    );

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                application,
                "Application status updated successfully"
            )
        );
});

// ADMIN: UPDATE INTERNAL NOTES
const updateJobApplicationNotes = asyncHandler(async (req, res) => {
    const payload = validatePayload(updateJobApplicationNotesSchema, req.body);
    const application = await updateJobApplicationNotesService(
        req.params.id,
        payload.adminNotes
    );

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                application,
                "Application notes updated successfully"
            )
        );
});

// ADMIN: DELETE APPLICATION
const deleteJobApplication = asyncHandler(async (req, res) => {
    const application = await deleteJobApplicationService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                { _id: application._id },
                "Job application deleted successfully"
            )
        );
});


const getJobApplicationResume = AsyncHandler(async (req, res) => {
    const result = await getJobApplicationResumeUrlService(req.params.id);

    return res.status(200).json({
        success: true,
        message: "Resume download link generated successfully.",
        data: result,
    });
});


export {
    createJobApplication,
    getJobApplications,
    getJobApplicationById,
    updateJobApplicationStatus,
    updateJobApplicationNotes,
    deleteJobApplication,
    getJobApplicationResume
};
