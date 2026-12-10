import { Router } from "express";

import {
    createSubscriber,
    getSubscribers,
    getSubscriberById,
    updateSubscriberStatus,
    deleteSubscriber,
} from "../controllers/subscriber.controller.js";

import protect  from "../middlewares/auth.middleware.js";

const router = Router();

// Public subscription endpoint
router.post("/", createSubscriber);

// Admin protected endpoints
router.use(protect);

router.get("/", getSubscribers);
router.get("/:id", getSubscriberById);
router.patch("/:id/status", updateSubscriberStatus);
router.delete("/:id", deleteSubscriber);

export default router;
