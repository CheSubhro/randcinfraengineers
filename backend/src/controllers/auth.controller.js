

import jwt from "jsonwebtoken";
import { createHash } from "crypto";

import { asyncHandler } from "../utils/AsyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import HttpStatus from "../utils/HttpStatus.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { User } from "../models/user.model.js";

const COOKIE_NAME = "admin_refresh_token";

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/auth",
};

const getAdminData = (admin) => ({
    id: admin._id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
    lastLoginAt: admin.lastLoginAt,
});

const hashToken = (token) => createHash("sha256").update(token).digest("hex");

const createAccessToken = (admin) =>
    jwt.sign(
        {
            sub: admin._id.toString(),
            ver: admin.tokenVersion,
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY || "15m",
        }
    );

const createRefreshToken = (admin) =>
    jwt.sign(
        {
            sub: admin._id.toString(),
            ver: admin.tokenVersion,
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY || "10d",
        }
    );

const setRefreshCookie = (res, token) => {
    res.cookie(COOKIE_NAME, token, {
        ...cookieOptions,
        maxAge: 10 * 24 * 60 * 60 * 1000,
    });
};

const clearRefreshCookie = (res) => {
    res.clearCookie(COOKIE_NAME, cookieOptions);
};

// LOGIN
const login = asyncHandler(async (req, res) => {
    const { email, password } = req.validatedBody;

    const admin = await User.findOne({ email }).select("+password");

    if (!admin || !(await admin.comparePassword(password))) {
        throw new ApiError(
            HttpStatus.UNAUTHORIZED,
            "Invalid email or password"
        );
    }

    admin.lastLoginAt = new Date();

    const refreshToken = createRefreshToken(admin);
    admin.refreshTokenHash = hashToken(refreshToken);

    await admin.save();

    const accessToken = createAccessToken(admin);

    setRefreshCookie(res, refreshToken);

    return res.status(HttpStatus.OK).json(
        new ApiResponse(
            HttpStatus.OK,
            {
                accessToken,
                admin: getAdminData(admin),
            },
            "Login successful"
        )
    );
});

// REFRESH ACCESS TOKEN
const refreshToken = asyncHandler(async (req, res) => {
    const token = req.cookies?.[COOKIE_NAME];

    if (!token) {
        throw new ApiError(HttpStatus.UNAUTHORIZED, "Refresh token not found");
    }

    try {
        const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);

        const admin = await User.findById(decoded.sub).select(
            "+refreshTokenHash"
        );

        if (
            !admin ||
            admin.tokenVersion !== decoded.ver ||
            admin.refreshTokenHash !== hashToken(token)
        ) {
            clearRefreshCookie(res);
            throw new ApiError(
                HttpStatus.UNAUTHORIZED,
                "Invalid refresh token"
            );
        }

        // Rotate refresh token
        const newRefreshToken = createRefreshToken(admin);
        admin.refreshTokenHash = hashToken(newRefreshToken);

        await admin.save();

        setRefreshCookie(res, newRefreshToken);

        return res.status(HttpStatus.OK).json(
            new ApiResponse(
                HttpStatus.OK,
                {
                    accessToken: createAccessToken(admin),
                },
                "Access token refreshed successfully"
            )
        );
    } catch (error) {
        clearRefreshCookie(res);

        if (error instanceof ApiError) {
            throw error;
        }

        throw new ApiError(
            HttpStatus.UNAUTHORIZED,
            "Refresh token expired or invalid"
        );
    }
});

// LOGOUT
const logout = asyncHandler(async (req, res) => {
    const token = req.cookies?.[COOKIE_NAME];

    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);

            const admin = await User.findById(decoded.sub).select(
                "+refreshTokenHash"
            );

            if (admin && admin.refreshTokenHash === hashToken(token)) {
                admin.refreshTokenHash = null;
                await admin.save();
            }
        } catch {
            // Clear invalid or expired cookie anyway
        }
    }

    clearRefreshCookie(res);

    return res
        .status(HttpStatus.OK)
        .json(new ApiResponse(HttpStatus.OK, null, "Logout successful"));
});

// GET ADMIN PROFILE
const getProfile = asyncHandler(async (req, res) => {
    return res.status(HttpStatus.OK).json(
        new ApiResponse(
            HttpStatus.OK,
            {
                admin: getAdminData(req.admin),
            },
            "Admin profile fetched successfully"
        )
    );
});

// CHANGE PASSWORD
const changePassword = asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.validatedBody;

    const admin = await User.findById(req.admin._id).select(
        "+password +refreshTokenHash"
    );

    if (!admin || !(await admin.comparePassword(currentPassword))) {
        throw new ApiError(
            HttpStatus.BAD_REQUEST,
            "Current password is incorrect"
        );
    }

    admin.password = newPassword;
    admin.tokenVersion += 1;
    admin.refreshTokenHash = null;

    await admin.save();

    clearRefreshCookie(res);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                null,
                "Password changed successfully. Please login again."
            )
        );
});

export { login, refreshToken, logout, getProfile, changePassword };




