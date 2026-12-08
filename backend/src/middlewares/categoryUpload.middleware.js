

import multer from "multer";
import {ApiError} from "../utils/ApiError.js";

const allowedMimeTypes = ["image/jpeg", "image/png", "image/webp"];

const multerUpload = multer({
    storage: multer.memoryStorage(),

    fileFilter: (req, file, cb) => {
        if (!allowedMimeTypes.includes(file.mimetype)) {
            return cb(
                new ApiError(400, "Only JPEG, PNG and WebP images are allowed"),
                false
            );
        }

        cb(null, true);
    },

    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1,
    },
}).single("image");

export const uploadCategoryImage = (req, res, next) => {
    multerUpload(req, res, (error) => {
        if (error instanceof multer.MulterError) {
            const statusCode = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;

            return next(
                new ApiError(
                    statusCode,
                    error.code === "LIMIT_FILE_SIZE"
                        ? "Image size cannot exceed 5MB"
                        : error.message
                )
            );
        }

        if (error) return next(error);

        next();
    });
};
