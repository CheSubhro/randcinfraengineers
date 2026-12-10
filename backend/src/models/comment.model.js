import mongoose, { Schema } from "mongoose";

// Define the schema for post comments and nested replies
const commentSchema = new Schema(
    {
        // Referenced post ID
        postId: {
            type: Schema.Types.ObjectId,
            ref: "Post",
            required: [true, "Post ID is required"],
            index: true,
        },
        // Parent comment ID for threaded replies (null for top-level comments)
        parentId: {
            type: Schema.Types.ObjectId,
            ref: "Comment",
            default: null,
            index: true,
        },
        // Commenter display name
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            minlength: [2, "Name must be at least 2 characters"],
            maxlength: [100, "Name cannot exceed 100 characters"],
        },
        // Commenter email (hidden by default for privacy)
        email: {
            type: String,
            trim: true,
            lowercase: true,
            maxlength: [254, "Email cannot exceed 254 characters"],
            default: "",
            select: false,
        },
        // Comment body text
        content: {
            type: String,
            required: [true, "Comment content is required"],
            trim: true,
            minlength: [1, "Comment content cannot be empty"],
            maxlength: [3000, "Comment content cannot exceed 3000 characters"],
        },
        // Moderation status
        status: {
            type: String,
            enum: {
                values: ["pending", "approved", "rejected", "spam"],
                message: "Invalid comment status",
            },
            default: "pending",
            index: true,
        },
        // Flag to highlight official admin/author replies
        isAdminReply: {
            type: Boolean,
            default: false,
        },
        // Authenticated user reference when logged in
        author: {
            type: Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },
    },
    // Additional schema options
    {
        timestamps: true,
        versionKey: false,
        toJSON: {
            transform: (doc, ret) => {
                ret.id = ret._id.toString();
                delete ret._id;
                delete ret.email;
                return ret;
            },
        },
    }
);

// Compound and field indexes for post threads and moderation queues
commentSchema.index({ postId: 1, status: 1, createdAt: -1 });
commentSchema.index({ postId: 1, parentId: 1, createdAt: 1 });
commentSchema.index({ status: 1, createdAt: -1 });
commentSchema.index({ createdAt: -1 });

// Create and export the Comment model
export const Comment = mongoose.model("Comment", commentSchema);

export default Comment;
