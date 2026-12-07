import { Router } from "express";

import {
    login,
    refreshToken,
    logout,
    getProfile,
    changePassword,
} from "../controllers/auth.controller.js";

import protect from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";
import { loginLimiter } from "../middlewares/rateLimit.middleware.js";

import { loginSchema, changePasswordSchema } from "../schemas/auth.schema.js";

const router = Router();

// Public routes
router.post("/login", loginLimiter, validate(loginSchema), login);
router.post("/refresh", refreshToken);
router.post("/logout", logout);

// Protected routes
router.get("/me", protect, getProfile);

router.patch(
    "/change-password",
    protect,
    validate(changePasswordSchema),
    changePassword
);

export default router;
