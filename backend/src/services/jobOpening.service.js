import mongoose from "mongoose";

import {JobOpening} from "../models/jobOpening.model.js";
import {ApiError} from "../utils/ApiError.js";

const slugify = (value = "") => {
    return value
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
};

const escapeRegex = (value = "") => {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

const generateUniqueSlug = async (value, excludeId = null) => {
    const baseSlug = slugify(value);

    if (!baseSlug) {
        throw new ApiError(400, "Invalid job title or slug.");
    }

    let slug = baseSlug;
    let counter = 1;

    while (true) {
        const query = { slug };

        if (excludeId) {
            query._id = { $ne: excludeId };
        }

        const existingJob = await JobOpening.findOne(query).select("_id");

        if (!existingJob) {
            return slug;
        }

        slug = `${baseSlug}-${counter}`;
        counter++;
    }
};

const validateJobOpeningId = (id) => {
    if (!mongoose.isValidObjectId(id)) {
        throw new ApiError(400, "Invalid job opening ID.");
    }
};

const validateAdmin = (adminId) => {
    if (!mongoose.isValidObjectId(adminId)) {
        throw new ApiError(401, "Invalid admin account.");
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

const parseBooleanFilter = (value) => {
    if (value === "true" || value === true) return true;
    if (value === "false" || value === false) return false;

    return null;
};

// CREATE JOB OPENING
export const createJobOpeningService = async (payload, adminId) => {
    validateAdmin(adminId);

    const slug = await generateUniqueSlug(payload.slug || payload.title);

    const status = payload.status || "draft";

    const jobOpening = await JobOpening.create({
        ...payload,
        slug,
        author: adminId,
        status,
        publishedAt: status === "published" ? new Date() : null,
    });

    return jobOpening;
};

// GET ALL JOB OPENINGS (ADMIN)
export const getJobOpeningsService = async (query = {}) => {
    const { page, limit } = getPagination(query);

    const filter = {};

    if (["draft", "published", "closed"].includes(query.status)) {
        filter.status = query.status;
    }

    if (query.department) {
        filter.department = query.department;
    }

    if (
        [
            "full-time",
            "part-time",
            "contract",
            "internship",
            "temporary",
        ].includes(query.employmentType)
    ) {
        filter.employmentType = query.employmentType;
    }

    const isFeatured = parseBooleanFilter(query.isFeatured);

    if (isFeatured !== null) {
        filter.isFeatured = isFeatured;
    }

    if (query.search?.trim()) {
        const searchRegex = new RegExp(escapeRegex(query.search.trim()), "i");

        filter.$or = [
            { title: searchRegex },
            { slug: searchRegex },
            { department: searchRegex },
            { location: searchRegex },
        ];
    }

    const skip = (page - 1) * limit;

    const [jobs, total] = await Promise.all([
        JobOpening.find(filter)
            .populate("author", "name email")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),

        JobOpening.countDocuments(filter),
    ]);

    return {
        jobs,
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

// GET SINGLE JOB OPENING (ADMIN)
export const getJobOpeningByIdService = async (id) => {
    validateJobOpeningId(id);

    const job = await JobOpening.findById(id).populate("author", "name email");

    if (!job) {
        throw new ApiError(404, "Job opening not found.");
    }

    return job;
};

// UPDATE JOB OPENING
export const updateJobOpeningService = async (id, payload) => {
    validateJobOpeningId(id);

    const job = await JobOpening.findById(id);

    if (!job) {
        throw new ApiError(404, "Job opening not found.");
    }

    const updateData = { ...payload };

    if (payload.title || payload.slug) {
        updateData.slug = await generateUniqueSlug(
            payload.slug || payload.title,
            id
        );
    }

    if (payload.status === "draft") {
        updateData.publishedAt = null;
    } else if (payload.status === "published" && job.status !== "published") {
        updateData.publishedAt = new Date();
    }

    Object.assign(job, updateData);

    await job.save();

    return job;
};

// DELETE JOB OPENING
export const deleteJobOpeningService = async (id) => {
    validateJobOpeningId(id);

    const job = await JobOpening.findById(id);

    if (!job) {
        throw new ApiError(404, "Job opening not found.");
    }

    await job.deleteOne();

    return job;
};

// PUBLISH JOB OPENING
export const publishJobOpeningService = async (id) => {
    validateJobOpeningId(id);

    const job = await JobOpening.findById(id);

    if (!job) {
        throw new ApiError(404, "Job opening not found.");
    }

    if (job.status === "published") {
        throw new ApiError(409, "Job is already published.");
    }

    job.status = "published";
    job.publishedAt = new Date();

    await job.save();

    return job;
};

// CLOSE JOB OPENING
export const closeJobOpeningService = async (id) => {
    validateJobOpeningId(id);

    const job = await JobOpening.findById(id);

    if (!job) {
        throw new ApiError(404, "Job opening not found.");
    }

    if (job.status === "closed") {
        throw new ApiError(409, "Job is already closed.");
    }

    job.status = "closed";

    await job.save();

    return job;
};

// GET PUBLIC JOB OPENINGS
export const getPublicJobOpeningsService = async (query = {}) => {
    const { page, limit } = getPagination(query);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const filter = {
        status: "published",
        publishedAt: { $ne: null },
        $or: [{ lastDate: null }, { lastDate: { $gte: today } }],
    };

    if (query.department) {
        filter.department = query.department;
    }

    if (
        [
            "full-time",
            "part-time",
            "contract",
            "internship",
            "temporary",
        ].includes(query.employmentType)
    ) {
        filter.employmentType = query.employmentType;
    }

    if (query.search?.trim()) {
        const searchRegex = new RegExp(escapeRegex(query.search.trim()), "i");

        filter.$and = [
            {
                $or: [
                    { title: searchRegex },
                    { slug: searchRegex },
                    { department: searchRegex },
                    { location: searchRegex },
                ],
            },
        ];
    }

    const skip = (page - 1) * limit;

    const [jobs, total] = await Promise.all([
        JobOpening.find(filter)
            .select("-author")
            .sort({ publishedAt: -1 })
            .skip(skip)
            .limit(limit),

        JobOpening.countDocuments(filter),
    ]);

    return {
        jobs,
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

// GET PUBLIC JOB DETAILS BY SLUG
export const getPublicJobOpeningBySlugService = async (slug) => {
    if (!slug || typeof slug !== "string") {
        throw new ApiError(400, "Invalid job slug.");
    }

    const normalizedSlug = slugify(slug);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const job = await JobOpening.findOne({
        slug: normalizedSlug,
        status: "published",
        publishedAt: { $ne: null },
        $or: [{ lastDate: null }, { lastDate: { $gte: today } }],
    }).select("-author");

    if (!job) {
        throw new ApiError(404, "Job opening not found.");
    }

    return job;
};
