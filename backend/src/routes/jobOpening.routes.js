import { Router } from "express";

import protect  from "../middlewares/auth.middleware.js";

import {
    createJobOpening,
    getJobOpenings,
    getJobOpeningById,
    updateJobOpening,
    deleteJobOpening,
    publishJobOpening,
    closeJobOpening,
    getPublicJobOpenings,
    getPublicJobOpeningBySlug,
} from "../controllers/jobOpening.controller.js";

const router = Router();

// Public Routes
router.get("/public", getPublicJobOpenings);
router.get("/public/:slug", getPublicJobOpeningBySlug);

// Protected Admin Routes
router.use(protect);

router.route("/").post(createJobOpening).get(getJobOpenings);

router.get("/:id", getJobOpeningById);
router.patch("/:id", updateJobOpening);
router.delete("/:id", deleteJobOpening);

router.patch("/:id/publish", publishJobOpening);
router.patch("/:id/close", closeJobOpening);

export default router;
