import mongoose, { Schema } from "mongoose";

// Define the schema for blog categories
const categorySchema = new Schema(
    {
        // Category display name
        name: {
            type: String,
            required: [true, "Category name is required"],
            trim: true,
            minlength: 2,
            maxlength: 80,
        },
        // URL-friendly unique slug
        slug: {
            type: String,
            required: [true, "Category slug is required"],
            unique: true,
            lowercase: true,
            trim: true,
            maxlength: 100,
        },
        // Optional description for category page or SEO
        description: {
            type: String,
            trim: true,
            maxlength: 500,
            default: "",
        },
        // WebP image URL (Cloudinary or storage URL)
        imageUrl: {
            type: String,
            default: null,
        },
        // Storage public ID for easy replace or delete
        imagePublicId: {
            type: String,
            default: null,
        },
        // Optional parent category for sub-category support
        parentId: {
            type: Schema.Types.ObjectId,
            ref: "Category",
            default: null,
            index: true,
        },
        // Active status toggle
        isActive: {
            type: Boolean,
            default: true,
        },
        // Cached post count under this category
        postCount: {
            type: Number,
            default: 0,
            min: 0,
        },
    },
    // Additional schema options
    {
        timestamps: true, // Adds createdAt and updatedAt fields
        versionKey: false,
        toJSON: {
            transform: (doc, ret) => {
                ret.id = ret._id.toString();
                delete ret._id;
                return ret;
            },
        },
    }
);

// Compound and secondary indexes for faster queries
categorySchema.index({ name: 1 });
categorySchema.index({ parentId: 1, isActive: 1 });

// Create and export the Category model
export const Category = mongoose.model("Category", categorySchema);
