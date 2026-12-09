import sharp from "sharp";

import { cloudinary } from "../utils/Cloudinary.js";
import { ApiError } from "../utils/ApiError.js";
import { Page } from "../models/page.model.js";
import { Post } from "../models/post.model.js";
import { Category } from "../models/category.model.js";

const extractCloudinaryPublicIdFromUrl = (url) => {
    if (!url || typeof url !== "string") return null;

    try {
        const parsed = new URL(url);
        const uploadMarker = "/image/upload/";
        const idx = parsed.pathname.indexOf(uploadMarker);
        if (idx === -1) return null;

        let rest = parsed.pathname.slice(idx + uploadMarker.length);
        // Remove optional transformation segments and version prefix (e.g. v1700000000/)
        rest = rest.replace(/^v\d+\//, "");
        const lastDot = rest.lastIndexOf(".");
        return lastDot > 0 ? rest.slice(0, lastDot) : rest;
    } catch {
        return null;
    }
};

// Upload Page Featured or Inline Image
export const uploadPageImageService = async (file, imageType = "inline") => {
    if (!file || !Buffer.isBuffer(file.buffer)) {
        throw new ApiError(400, "Please select a valid image file to upload.");
    }

    if (!["featured", "inline"].includes(imageType)) {
        throw new ApiError(400, "Invalid page image type.");
    }

    let uploadedPublicId = null;

    const folder =
        imageType === "featured"
            ? "randc/pages/featured"
            : "randc/pages/inline";

    try {
        const { data: optimizedBuffer, info } = await sharp(file.buffer)
            .rotate()
            .resize({
                width: 1600,
                height: 1600,
                fit: "inside",
                withoutEnlargement: true,
            })
            .webp({
                quality: 82,
                effort: 5,
            })
            .toBuffer({
                resolveWithObject: true,
            });

        const base64Image = `data:image/webp;base64,${optimizedBuffer.toString("base64")}`;

        const result = await cloudinary.uploader.upload(base64Image, {
            folder,
            resource_type: "image",
            format: "webp",
        });

        uploadedPublicId = result.public_id;

        return {
            originalName: file.originalname,
            url: result.url,
            secureUrl: result.secure_url,
            publicId: result.public_id,
            format: "webp",
            resourceType: "image",
            mimeType: "image/webp",
            width: info.width,
            height: info.height,
            bytes: info.size,
            folder,
        };
    } catch (error) {
        if (uploadedPublicId) {
            await cloudinary.uploader
                .destroy(uploadedPublicId, {
                    resource_type: "image",
                    invalidate: true,
                })
                .catch(() => null);
        }

        console.error("Page image upload failed:", error.message);

        if (error instanceof ApiError) {
            throw error;
        }

        throw new ApiError(500, "Failed to process or upload page image.");
    }
};

// Delete Page Image from Cloudinary
export const deletePageImageService = async (publicId) => {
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
        console.error("Page image deletion failed:", error.message);

        throw new ApiError(500, "Failed to delete page image.");
    }
};

// Collect Cloudinary public IDs from Featured and Inline Images
export const getPageImagePublicIds = (page) => {
    const publicIds = new Set();

    if (page?.imagePublicId) {
        publicIds.add(page.imagePublicId);
    }

    const scanContent = (node) => {
        if (!node || typeof node !== "object") return;

        if (Array.isArray(node)) {
            node.forEach(scanContent);
            return;
        }

        if (node.type === "image" && node.attrs) {
            const publicId =
                node.attrs.publicId ||
                node.attrs.imagePublicId ||
                extractCloudinaryPublicIdFromUrl(node.attrs.src);

            if (publicId) {
                publicIds.add(publicId);
            }
        }

        Object.values(node).forEach(scanContent);
    };

    scanContent(page?.content);

    return [...publicIds];
};

// Check whether another Page, Post or Category uses this image
export const isPageImageInUseService = async (
    publicId,
    excludePageId = null
) => {
    if (!publicId) return false;

    const pageFilter = excludePageId ? { _id: { $ne: excludePageId } } : {};

    const [postUsage, categoryUsage, pages] = await Promise.all([
        Post.exists({ imagePublicId: publicId }),
        Category.exists({ imagePublicId: publicId }),
        Page.find(pageFilter).select("imagePublicId content").lean(),
    ]);

    if (postUsage || categoryUsage) {
        return true;
    }

    return pages.some((page) => getPageImagePublicIds(page).includes(publicId));
};

// Delete only when no document is using the image
export const deletePageImageIfUnusedService = async (
    publicId,
    excludePageId = null
) => {
    if (!publicId) return false;

    const isInUse = await isPageImageInUseService(publicId, excludePageId);

    if (isInUse) {
        return false;
    }

    await deletePageImageService(publicId);

    return true;
};
