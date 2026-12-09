import sharp from "sharp";
import { cloudinary } from "../utils/Cloudinary.js";
import { ApiError } from "../utils/ApiError.js";

const CATEGORY_IMAGE_FOLDER = "randc/categories";

export const uploadCategoryImageToCloudinary = async (fileBuffer) => {
    if (!fileBuffer) return null;

    try {
        // Convert and optimize image using Sharp
        const optimizedBuffer = await sharp(fileBuffer)
            .rotate()
            .resize({
                width: 1200,
                height: 1200,
                fit: "inside",
                withoutEnlargement: true,
            })
            .webp({
                quality: 82,
                effort: 5,
            })
            .toBuffer();

        // Upload optimized WebP image to Cloudinary
        const base64Image = `data:image/webp;base64,${optimizedBuffer.toString(
            "base64"
        )}`;

        const response = await cloudinary.uploader.upload(base64Image, {
            folder: CATEGORY_IMAGE_FOLDER,
            resource_type: "image",
            format: "webp",
            unique_filename: true,
            overwrite: false,
        });

        return {
            imageUrl: response.secure_url,
            imagePublicId: response.public_id,
            format: response.format,
            width: response.width,
            height: response.height,
            bytes: response.bytes,
        };
    } catch (error) {
        console.error("Category image upload failed:", error.message);

        throw new ApiError(500, "Failed to process or upload category image");
    }
};

export const deleteCategoryImageFromCloudinary = async (publicId) => {
    if (!publicId) return null;

    try {
        const response = await cloudinary.uploader.destroy(publicId, {
            resource_type: "image",
            invalidate: true,
        });

        if (response.result !== "ok" && response.result !== "not found") {
            throw new Error(`Cloudinary deletion result: ${response.result}`);
        }

        return response;
    } catch (error) {
        console.error("Category image deletion failed:", {
            publicId,
            error: error.message,
        });

        throw new ApiError(
            500,
            "Failed to delete category image from Cloudinary"
        );
    }
};
