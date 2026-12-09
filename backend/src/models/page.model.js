import mongoose, { Schema } from "mongoose";

// Define the schema for static and dynamic pages
const pageSchema = new Schema(
    {
        // Page title
        title: {
            type: String,
            required: [true, "Page title is required"],
            trim: true,
            minlength: 2,
            maxlength: 150,
        },
        // Unique URL-friendly slug
        slug: {
            type: String,
            required: [true, "Page slug is required"],
            unique: true,
            lowercase: true,
            trim: true,
            maxlength: 180,
        },
        // Short page summary for previews and listings
        excerpt: {
            type: String,
            trim: true,
            maxlength: 300,
            default: "",
        },
        // Rich content body (Tiptap editor JSON or structured payload)
        content: {
            type: Schema.Types.Mixed,
            default: () => ({
                type: "doc",
                content: [],
            }),
        },
        // Featured WebP image URL
        featuredImage: {
            type: String,
            default: null,
        },
        // Storage public ID for easy replace or delete
        imagePublicId: {
            type: String,
            default: null,
        },
        // Publication workflow status
        status: {
            type: String,
            enum: ["draft", "published"],
            default: "draft",
            index: true,
        },
        // Admin or author reference
        author: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        // Timestamp when page goes live
        publishedAt: {
            type: Date,
            default: null,
        },
        // SEO meta title
        metaTitle: {
            type: String,
            trim: true,
            maxlength: 180,
            default: "",
        },
        // SEO meta description
        metaDescription: {
            type: String,
            trim: true,
            maxlength: 300,
            default: "",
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

// Compound and text indexes for search and filtering
pageSchema.index({ title: "text", excerpt: "text" });
pageSchema.index({ status: 1, publishedAt: -1 });
pageSchema.index({ createdAt: -1 });

// Create and export the Page model
export const Page = mongoose.model("Page", pageSchema);
