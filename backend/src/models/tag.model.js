import mongoose, { Schema } from "mongoose";

// Define the schema for post tags
const tagSchema = new Schema(
    {
        // Tag display name
        name: {
            type: String,
            required: [true, "Tag name is required"],
            trim: true,
            minlength: 2,
            maxlength: 40,
        },
        // Normalized lowercase name to prevent case-insensitive duplicates
        nameNormalized: {
            type: String,
            required: true,
            unique: true,
            select: false,
        },
        // URL-friendly unique slug
        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            maxlength: 60,
        },
        // Short description of the tag
        description: {
            type: String,
            trim: true,
            maxlength: 200,
            default: "",
        },
        // Hex color code for UI badges
        color: {
            type: String,
            default: "#64748B",
            match: /^#[0-9A-Fa-f]{6}$/,
        },
        // Toggle tag visibility and availability
        isActive: {
            type: Boolean,
            default: true,
        },
        // Total number of posts using this tag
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
                delete ret.nameNormalized;
                return ret;
            },
        },
    }
);

// Compound and field indexes for search and filtering
tagSchema.index({ name: 1 });
tagSchema.index({ isActive: 1, name: 1 });

// Create and export the Tag model
export const Tag = mongoose.model("Tag", tagSchema);
