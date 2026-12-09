import { Router } from "express";

import protect from "../middlewares/auth.middleware.js";

import {
    createTag,
    getTags,
    getTagById,
    updateTag,
    deleteTag,
} from "../controllers/tag.controller.js";

const router = Router();

// All tag routes require authentication.
router.use(protect);

router.route("/").post(createTag).get(getTags);

router.route("/:id").get(getTagById).patch(updateTag).delete(deleteTag);

export default router;
