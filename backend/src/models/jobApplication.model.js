import mongoose, { Schema } from "mongoose";

// Define the schema for job applications
const jobApplicationSchema = new Schema(
    {
        // Referenced job opening ID
        jobId: {
            type: Schema.Types.ObjectId,
            ref: "JobOpening",
            required: [true, "Job ID is required"],
            index: true,
        },
        // Candidate full name
        applicantName: {
            type: String,
            required: [true, "Applicant name is required"],
            trim: true,
            minlength: 2,
            maxlength: 150,
        },
        // Candidate email address
        email: {
            type: String,
            required: [true, "Email is required"],
            trim: true,
            lowercase: true,
            maxlength: 254,
        },
        // Candidate contact number
        phone: {
            type: String,
            required: [true, "Phone number is required"],
            trim: true,
            maxlength: 20,
        },
        // Candidate current city or location
        currentLocation: {
            type: String,
            trim: true,
            maxlength: 150,
            default: "",
        },
        // Candidate work experience summary
        experience: {
            type: String,
            trim: true,
            maxlength: 100,
            default: "",
        },
        // Optional cover letter message
        coverLetter: {
            type: String,
            trim: true,
            maxlength: 3000,
            default: "",
        },
        // Uploaded resume file metadata
        resume: {
            originalName: {
                type: String,
                required: [true, "Resume original name is required"],
            },
            secureUrl: {
                type: String,
                required: [true, "Resume URL is required"],
            },
            publicId: {
                type: String,
                required: [true, "Resume public ID is required"],
            },
            format: {
                type: String,
                default: "pdf",
            },
            bytes: {
                type: Number,
                default: 0,
            },
        },
        // Application review workflow status
        status: {
            type: String,
            enum: [
                "new",
                "under-review",
                "shortlisted",
                "rejected",
                "selected",
            ],
            default: "new",
            index: true,
        },
        // Internal notes added during review
        adminNotes: {
            type: String,
            trim: true,
            maxlength: 3000,
            default: "",
        },
        // Timestamp when application was reviewed
        reviewedAt: {
            type: Date,
            default: null,
        },
        // Admin or reviewer reference
        reviewedBy: {
            type: Schema.Types.ObjectId,
            ref: "User",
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

// Prevent the same email from applying to the same job more than once
jobApplicationSchema.index({ jobId: 1, email: 1 }, { unique: true });
jobApplicationSchema.index({ createdAt: -1 });
jobApplicationSchema.index({ status: 1, createdAt: -1 });

// Create and export the JobApplication model
export const JobApplication = mongoose.model(
    "JobApplication",
    jobApplicationSchema
);
