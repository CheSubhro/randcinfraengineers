import mongoose, { Schema } from "mongoose";

// Define the schema for job openings
const jobOpeningSchema = new Schema(
    {
        // Job title
        title: {
            type: String,
            required: [true, "Job title is required"],
            trim: true,
            minlength: 2,
            maxlength: 150,
        },
        // Unique URL-friendly slug
        slug: {
            type: String,
            required: [true, "Job slug is required"],
            unique: true,
            lowercase: true,
            trim: true,
            maxlength: 180,
        },
        // Department or team name
        department: {
            type: String,
            trim: true,
            maxlength: 100,
            default: "",
        },
        // Job location or remote info
        location: {
            type: String,
            required: [true, "Job location is required"],
            trim: true,
            maxlength: 150,
        },
        // Nature of employment
        employmentType: {
            type: String,
            enum: [
                "full-time",
                "part-time",
                "contract",
                "internship",
                "temporary",
            ],
            required: [true, "Employment type is required"],
            default: "full-time",
        },
        // Required experience summary
        experience: {
            type: String,
            trim: true,
            maxlength: 100,
            default: "",
        },
        // Compensation or CTC range
        salaryRange: {
            type: String,
            trim: true,
            maxlength: 100,
            default: "",
        },
        // Number of open positions
        vacancies: {
            type: Number,
            required: [true, "Vacancies count is required"],
            min: 1,
            default: 1,
        },
        // Detailed role overview
        description: {
            type: String,
            required: [true, "Job description is required"],
            trim: true,
        },
        // Key day-to-day responsibilities
        responsibilities: {
            type: [String],
            default: [],
        },
        // Candidate qualifications and skills
        requirements: {
            type: [String],
            default: [],
        },
        // Application deadline
        lastDate: {
            type: Date,
            default: null,
        },
        // Publication workflow status
        status: {
            type: String,
            enum: ["draft", "published", "closed"],
            default: "draft",
            index: true,
        },
        // Highlight job on career page
        isFeatured: {
            type: Boolean,
            default: false,
        },
        // Timestamp when job goes live
        publishedAt: {
            type: Date,
            default: null,
        },
        // Admin or recruiter reference
        author: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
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
jobOpeningSchema.index({ title: "text", department: "text", location: "text" });
jobOpeningSchema.index({ status: 1, publishedAt: -1 });
jobOpeningSchema.index({ createdAt: -1 });

// Create and export the JobOpening model
export const JobOpening = mongoose.model("JobOpening", jobOpeningSchema);
