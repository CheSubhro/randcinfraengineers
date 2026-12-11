import { Router } from "express";

import { getDashboardOverview } from "../controllers/dashboard.controller.js";

import protect  from "../middlewares/auth.middleware.js";

const router = Router();

router.use(protect);

router.get("/overview", getDashboardOverview);

export default router;
