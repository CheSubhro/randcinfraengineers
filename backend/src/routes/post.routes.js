import { Router } from "express";

import protect from "../middlewares/auth.middleware.js";
import { uploadPostImage } from "../middlewares/postUpload.middleware.js";

import {
    createPost,
    getPosts,
    getPostById,
    updatePost,
    deletePost,
    publishPost,
    unpublishPost,
} from "../controllers/post.controller.js";

const router = Router();

// All post routes require authentication.
router.use(protect);

router.route("/").post(uploadPostImage, createPost).get(getPosts);

router.patch("/:id/publish", publishPost);
router.patch("/:id/unpublish", unpublishPost);

router
    .route("/:id")
    .get(getPostById)
    .patch(uploadPostImage, updatePost)
    .delete(deletePost);

export default router;
