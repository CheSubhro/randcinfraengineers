import mongoose from "mongoose";
import { JobApplication } from "../models/jobApplication.model.js";
import { JobOpening } from "../models/jobOpening.model.js";
import { cloudinary } from "../utils/Cloudinary.js";
import { ApiError } from "../utils/ApiError.js";
import HttpStatus from "../utils/HttpStatus.js";

const ALLOWED_STATUSES = [
    "new",
    "under-review",
    "shortlisted",
    "rejected",
    "selected",
];

const validateApplicationId = (id) => {
    if (!mongoose.isValidObjectId(id)) {
        throw new ApiError(HttpStatus.BAD_REQUEST, "Invalid application ID");
    }
};

const validateAdmin = (adminId) => {
    if (!mongoose.isValidObjectId(adminId)) {
        throw new ApiError(HttpStatus.UNAUTHORIZED, "Invalid admin account");
    }
};

const getPagination = (query = {}) => {
    const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
    const limit = Math.min(
        100,
        Math.max(1, Number.parseInt(query.limit, 10) || 10)
    );

    return { page, limit };
};

const uploadResumeToCloudinary = (file) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "randc/job-applications/resumes",
                resource_type: "raw",
                type: "authenticated",
                use_filename: true,
                unique_filename: true,
                overwrite: false,
            },
            (error, result) => {
                if (error) return reject(error);
                resolve(result);
            }
        );

        stream.end(file.buffer);
    });
};

const deleteResumeFromCloudinary = async (publicId) => {
    if (!publicId) return;

    await cloudinary.uploader.destroy(publicId, {
        resource_type: "raw",
        type: "authenticated",
    });
};

// PUBLIC: SUBMIT JOB APPLICATION
const createJobApplicationService = async (payload, file) => {
    if (!file) {
        throw new ApiError(HttpStatus.BAD_REQUEST, "Resume is required");
    }

    const job = await JobOpening.findOne({
        _id: payload.jobId,
        status: "published",
        publishedAt: { $ne: null },
    }).select("_id title lastDate");

    if (!job) {
        throw new ApiError(
            HttpStatus.BAD_REQUEST,
            "This job is not available for applications"
        );
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (job.lastDate && job.lastDate < today) {
        throw new ApiError(
            HttpStatus.BAD_REQUEST,
            "Application deadline has passed."
        );
    }

    let uploadedResume;

    try {
        uploadedResume = await uploadResumeToCloudinary(file);

        const application = await JobApplication.create({
            ...payload,
            jobId: job._id,
            resume: {
                originalName: file.originalname,
                secureUrl: uploadedResume.secure_url,
                publicId: uploadedResume.public_id,
                format: uploadedResume.format,
                bytes: uploadedResume.bytes,
            },
        });

        return application;
    } catch (error) {
        if (uploadedResume?.public_id) {
            await deleteResumeFromCloudinary(uploadedResume.public_id).catch(
                () => {}
            );
        }

        if (error.code === 11000) {
            throw new ApiError(
                HttpStatus.CONFLICT,
                "You have already applied for this job"
            );
        }

        throw error;
    }
};

// ADMIN: GET ALL APPLICATIONS
const getJobApplicationsService = async (query = {}) => {
    const { page, limit } = getPagination(query);
    const filter = {};

    if (ALLOWED_STATUSES.includes(query.status)) {
        filter.status = query.status;
    }

    if (query.jobId && mongoose.isValidObjectId(query.jobId)) {
        filter.jobId = query.jobId;
    }

    if (query.search?.trim()) {
        const search = query.search.trim();
        const regex = new RegExp(
            search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
            "i"
        );

        filter.$or = [
            { applicantName: regex },
            { email: regex },
            { phone: regex },
        ];
    }

    const skip = (page - 1) * limit;

    const [applications, total] = await Promise.all([
        JobApplication.find(filter)
            .populate("jobId", "title slug department location")
            .populate("reviewedBy", "name email")
            .select("-resume.secureUrl -resume.publicId")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),
        JobApplication.countDocuments(filter),
    ]);

    return {
        applications,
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

// ADMIN: GET APPLICATION DETAILS
const getJobApplicationByIdService = async (id) => {
    validateApplicationId(id);

    const application = await JobApplication.findById(id)
        .populate("jobId", "title slug department location")
        .populate("reviewedBy", "name email")
        .select("-resume.secureUrl -resume.publicId");

    if (!application) {
        throw new ApiError(HttpStatus.NOT_FOUND, "Job application not found");
    }

    return application;
};

// ADMIN: UPDATE APPLICATION STATUS
const updateJobApplicationStatusService = async (id, status, adminId) => {
    validateApplicationId(id);
    validateAdmin(adminId);

    const application = await JobApplication.findById(id);

    if (!application) {
        throw new ApiError(HttpStatus.NOT_FOUND, "Job application not found");
    }

    application.status = status;
    application.reviewedAt = new Date();
    application.reviewedBy = adminId;

    await application.save();

    return application;
};

// ADMIN: UPDATE INTERNAL NOTES
const updateJobApplicationNotesService = async (id, adminNotes) => {
    validateApplicationId(id);

    const application = await JobApplication.findById(id);

    if (!application) {
        throw new ApiError(HttpStatus.NOT_FOUND, "Job application not found");
    }

    application.adminNotes = adminNotes;

    await application.save();

    return application;
};

// ADMIN: DELETE APPLICATION
const deleteJobApplicationService = async (id) => {
    validateApplicationId(id);

    const application = await JobApplication.findById(id);

    if (!application) {
        throw new ApiError(HttpStatus.NOT_FOUND, "Job application not found");
    }

    const publicId = application.resume?.publicId;

    await application.deleteOne();

    if (publicId) {
        try {
            await deleteResumeFromCloudinary(publicId);
        } catch (error) {
            console.error("Resume cleanup failed:", error);
        }
    }

    return application;
};

// ADMIN: GET SIGNED RESUME DOWNLOAD URL
const getJobApplicationResumeUrlService = async (id) => {
    validateApplicationId(id);

    const application = await JobApplication.findById(id).select(
        "resume.originalName resume.format resume.publicId"
    );

    if (!application) {
        throw new ApiError(HttpStatus.NOT_FOUND, "Job application not found");
    }

    const { originalName, format, publicId } = application.resume || {};

    if (!publicId || !format) {
        throw new ApiError(HttpStatus.NOT_FOUND, "Resume file not found");
    }

    const expiresAt = Math.floor(Date.now() / 1000) + 60;

    const downloadUrl = cloudinary.utils.private_download_url(
        publicId,
        format,
        {
            resource_type: "raw",
            type: "authenticated",
            expires_at: expiresAt,
            attachment: true,
        }
    );

    return {
        downloadUrl,
        originalName,
        expiresAt,
    };
};

export {
    createJobApplicationService,
    getJobApplicationsService,
    getJobApplicationByIdService,
    updateJobApplicationStatusService,
    updateJobApplicationNotesService,
    deleteJobApplicationService,
    getJobApplicationResumeUrlService,
};
