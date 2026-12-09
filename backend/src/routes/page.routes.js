import { Router } from "express";

import {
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
} from "../controllers/page.controller.js";

import protect from "../middlewares/auth.middleware.js";
import { uploadPageImage as uploadPageImageMiddleware } from "../middlewares/pageUpload.middleware.js";

const router = Router();

// Public routes
router.get("/public", getPublicPages);
router.get("/public/:slug", getPublicPageBySlug);

// Protected Admin routes
router.use(protect);

// Page image uploads (featured or inline)
router.post("/images/:type", uploadPageImageMiddleware, uploadPageImage);

// Collection routes (supports JSON or multipart/form-data with optional image file)
router.route("/").post(uploadPageImageMiddleware, createPage).get(getPages);

// Publish / Unpublish actions before generic :id route
router.patch("/:id/publish", publishPage);
router.patch("/:id/unpublish", unpublishPage);

// Single page routes
router
    .route("/:id")
    .get(getPageById)
    .patch(uploadPageImageMiddleware, updatePage)
    .delete(deletePage);

export default router;
