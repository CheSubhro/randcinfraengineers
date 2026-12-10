import mongoose, { Schema } from "mongoose";

// Define the schema for newsletter subscribers
const subscriberSchema = new Schema(
    {
        // Subscriber display name
        name: {
            type: String,
            trim: true,
            maxlength: 150,
            default: "",
        },
        // Unique subscriber email address
        email: {
            type: String,
            required: [true, "Email is required"],
            trim: true,
            lowercase: true,
            maxlength: 254,
            unique: true,
        },
        // Current subscription state
        status: {
            type: String,
            enum: ["active", "unsubscribed"],
            default: "active",
            index: true,
        },
        // Origin of subscription
        source: {
            type: String,
            enum: ["website", "admin"],
            default: "website",
        },
        // Timestamp when user gave subscription consent
        consentAt: {
            type: Date,
            required: [true, "Consent timestamp is required"],
        },
        // Timestamp when subscription became active
        subscribedAt: {
            type: Date,
            default: Date.now,
        },
        // Timestamp when user unsubscribed
        unsubscribedAt: {
            type: Date,
            default: null,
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

// Compound and field indexes for listing and filtering
subscriberSchema.index({ createdAt: -1 });
subscriberSchema.index({ status: 1, createdAt: -1 });

// Create and export the Subscriber model
export const Subscriber = mongoose.model("Subscriber", subscriberSchema);
