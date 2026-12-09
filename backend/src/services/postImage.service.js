import sharp from "sharp";
import { cloudinary } from "../utils/Cloudinary.js";
import { ApiError } from "../utils/ApiError.js";

export const uploadPostImageService = async (file) => {
    if (!file) return null;

    try {
        const optimizedBuffer = await sharp(file.buffer)
            .rotate()
            .resize({
                width: 1600,
                height: 1600,
                fit: "inside",
                withoutEnlargement: true,
            })
            .webp({ quality: 82, effort: 5 })
            .toBuffer();

        const base64Image = `data:image/webp;base64,${optimizedBuffer.toString("base64")}`;

        const result = await cloudinary.uploader.upload(base64Image, {
            folder: "randc/posts",
            resource_type: "image",
            format: "webp",
        });

        return {
            featuredImage: result.secure_url,
            imagePublicId: result.public_id,
        };
    } catch (error) {
        console.error("Post image upload failed:", error.message);
        throw new ApiError(500, "Failed to process or upload post image");
    }
};

export const deletePostImageService = async (publicId) => {
    if (!publicId) return;

    try {
        const result = await cloudinary.uploader.destroy(publicId, {
            resource_type: "image",
            invalidate: true,
        });

        if (!["ok", "not found"].includes(result.result)) {
            throw new Error(`Cloudinary deletion failed: ${result.result}`);
        }
    } catch (error) {
        console.error("Post image deletion failed:", error.message);
        throw new ApiError(500, "Failed to delete post image");
    }
};
