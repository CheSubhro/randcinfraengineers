import multer from "multer";
import path from "path";
import { ApiError } from "../utils/ApiError.js";
import HttpStatus from "../utils/HttpStatus.js";

const ALLOWED_MIME_TYPES = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];

const DOC_SIGNATURE = Buffer.from([
    0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1,
]);

const storage = multer.memoryStorage();

const fileFilter = (req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();

    if (
        !ALLOWED_MIME_TYPES.includes(file.mimetype) ||
        !ALLOWED_EXTENSIONS.includes(extension)
    ) {
        return callback(
            new ApiError(
                HttpStatus.BAD_REQUEST,
                "Only PDF, DOC, and DOCX resumes are allowed"
            )
        );
    }

    callback(null, true);
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1,
    },
});

const uploadResume = upload.single("resume");

// VERIFY ACTUAL FILE MAGIC BYTES (PDF, DOC, DOCX)
const validateResumeSignature = (req, res, next) => {
    if (!req.file) {
        return next(
            new ApiError(HttpStatus.BAD_REQUEST, "Resume file is required")
        );
    }

    const buffer = req.file.buffer;

    const isPdf =
        buffer.length >= 5 &&
        buffer.subarray(0, 5).toString("ascii") === "%PDF-";

    const isDocx =
        buffer.length >= 4 &&
        buffer[0] === 0x50 &&
        buffer[1] === 0x4b &&
        buffer[2] === 0x03 &&
        buffer[3] === 0x04;

    const isDoc =
        buffer.length >= 8 && buffer.subarray(0, 8).equals(DOC_SIGNATURE);

    if (!isPdf && !isDocx && !isDoc) {
        return next(
            new ApiError(HttpStatus.BAD_REQUEST, "Invalid resume file content")
        );
    }

    next();
};

export { uploadResume, validateResumeSignature };
