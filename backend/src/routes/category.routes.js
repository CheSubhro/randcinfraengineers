import { Router } from "express";

import protect  from "../middlewares/auth.middleware.js";
import { uploadCategoryImage } from "../middlewares/categoryUpload.middleware.js";

import {
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
} from "../controllers/category.controller.js";

const router = Router();

// All category routes require authentication.
router.use(protect);

router.route("/").post(uploadCategoryImage, createCategory).get(getCategories);

router
    .route("/:id")
    .get(getCategoryById)
    .patch(uploadCategoryImage, updateCategory)
    .delete(deleteCategory);

export default router;
