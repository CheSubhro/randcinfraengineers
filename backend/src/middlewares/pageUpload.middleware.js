import multer from "multer";
import { ApiError } from "../utils/ApiError.js";

const storage = multer.memoryStorage();

const fileFilter = (req, file, callback) => {
    const allowedMimeTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedMimeTypes.includes(file.mimetype)) {
        return callback(
            new ApiError(400, "Only JPEG, PNG and WebP images are allowed.")
        );
    }

    callback(null, true);
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1,
    },
});

export const uploadPageImage = (req, res, next) => {
    upload.single("image")(req, res, (error) => {
        if (error instanceof multer.MulterError) {
            if (error.code === "LIMIT_FILE_SIZE") {
                return next(
                    new ApiError(400, "Image size cannot exceed 5 MB.")
                );
            }

            return next(new ApiError(400, error.message));
        }

        if (error) {
            return next(error);
        }

        next();
    });
};
