import { Router } from "express";
import protect from "../middlewares/auth.middleware.js";
import {
    uploadResume,
    validateResumeSignature,
} from "../middlewares/jobApplicationUpload.middleware.js";
import {
    createJobApplication,
    getJobApplications,
    getJobApplicationById,
    updateJobApplicationStatus,
    updateJobApplicationNotes,
    deleteJobApplication,
    getJobApplicationResume,
} from "../controllers/jobApplication.controller.js";

const router = Router();

// Public Route
router.post("/", uploadResume, validateResumeSignature, createJobApplication);

// Protected Admin Routes
router.use(protect);

router.get("/", getJobApplications);
router.get("/:id", getJobApplicationById);
router.get("/:id/resume", getJobApplicationResume);
router.patch("/:id/status", updateJobApplicationStatus);
router.patch("/:id/notes", updateJobApplicationNotes);
router.delete("/:id", deleteJobApplication);

export default router;
