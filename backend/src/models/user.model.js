
import mongoose, { Schema } from "mongoose";
import bcrypt from "bcryptjs";

// Define the schema for the super admin user
const userSchema = new Schema(
    {
        // Account key field
        accountKey: {
            type: String,
            default: "SUPER_ADMIN",
            unique: true,
            immutable: true,
        },
        // Name field
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            maxlength: 100,
        },
        // Email field
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
        },
        // Password field (hashed)
        password: {
            type: String,
            required: [true, "Password is required"],
            select: false,
        },
        // Role field
        role: {
            type: String,
            enum: ["super_admin"],
            default: "super_admin",
            immutable: true,
        },
        // Token version for session invalidation
        tokenVersion: {
            type: Number,
            default: 0,
        },
        // Hashed refresh token field
        refreshTokenHash: {
            type: String,
            default: null,
            select: false,
        },
        // Last login timestamp
        lastLoginAt: {
            type: Date,
            default: null,
        },
    },
    // Additional options
    {
        timestamps: true, // Adds createdAt and updatedAt fields
    }
);

// Middleware function to hash the password before saving
userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();

    this.password = await bcrypt.hash(this.password, 12);
    next();
});

// Method to compare plain password with hashed password
userSchema.methods.comparePassword = function (password) {
    return bcrypt.compare(password, this.password);
};

// Create and export the User model
export const User = mongoose.model("User", userSchema);