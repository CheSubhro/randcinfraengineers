import { Router } from "express";

import {
    createComment,
    getComments,
    getCommentById,
    updateCommentStatus,
    createCommentReply,
    deleteComment,
    getPublicComments,
} from "../controllers/comment.controller.js";

import protect from "../middlewares/auth.middleware.js";
import { commentLimiter } from "../middlewares/rateLimit.middleware.js";

const router = Router();

// Public: Submit a comment
router.post("/", commentLimiter, createComment);

// Public: Get approved comments for a published post
router.get("/public/:postId", getPublicComments);

// Admin protected routes
router.use(protect);

router.get("/", getComments);

router.get("/:id", getCommentById);

router.patch("/:id/status", updateCommentStatus);

router.post("/:id/reply", createCommentReply);

router.delete("/:id", deleteComment);

export default router;
