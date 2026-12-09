import mongoose, { Schema } from "mongoose";

// Define the schema for blog and project posts
const postSchema = new Schema(
    {
        // Post headline
        title: {
            type: String,
            required: [true, "Post title is required"],
            trim: true,
            minlength: 3,
            maxlength: 180,
        },
        // URL-friendly unique slug
        slug: {
            type: String,
            required: [true, "Post slug is required"],
            unique: true,
            lowercase: true,
            trim: true,
            maxlength: 200,
        },
        // Short summary for cards and previews
        excerpt: {
            type: String,
            trim: true,
            maxlength: 500,
            default: "",
        },
        // Rich content body (editor blocks or structured payload)
        content: {
            type: Schema.Types.Mixed,
            required: [true, "Post content is required"],
        },
        // Multiple categories / sub-categories associated with the post
        categories: [
            {
                type: Schema.Types.ObjectId,
                ref: "Category",
                required: true,
            },
        ],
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
            enum: ["draft", "published", "scheduled"],
            default: "draft",
            index: true,
        },
        // Highlight post in featured sections
        isFeatured: {
            type: Boolean,
            default: false,
        },
        // Admin or author reference
        author: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        // Timestamp when post goes live
        publishedAt: {
            type: Date,
            default: null,
        },
        // Target publish time for scheduled posts
        scheduledAt: {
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
        // Searchable topic tags
        tags: {
            type: [
                {
                    type: Schema.Types.ObjectId,
                    ref: "Tag",
                },
            ],
            default: [],
            validate: {
                validator: (tags) =>
                    tags.length <= 10 &&
                    new Set(tags.map((tag) => tag.toString())).size ===
                        tags.length,
                message: "A post can have up to 10 unique tags",
            },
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
postSchema.index({ title: "text", excerpt: "text" });
postSchema.index({ categories: 1, status: 1 });
postSchema.index({ status: 1, publishedAt: -1 });
postSchema.index({ isFeatured: 1, status: 1 });

// Create and export the Post model
export const Post = mongoose.model("Post", postSchema);
