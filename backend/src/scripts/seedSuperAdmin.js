import "dotenv/config";

import mongoose from "mongoose";
import connectDB from "../db/index.js";
import {User} from "../models/user.model.js";

const seedSuperAdmin = async () => {
    try {
        const { SUPER_ADMIN_NAME, SUPER_ADMIN_EMAIL, SUPER_ADMIN_PASSWORD } =
            process.env;

        if (!SUPER_ADMIN_NAME || !SUPER_ADMIN_EMAIL || !SUPER_ADMIN_PASSWORD) {
            throw new Error("Super Admin environment variables are missing");
        }

        if (SUPER_ADMIN_PASSWORD.length < 12) {
            throw new Error(
                "Super Admin password must be at least 12 characters"
            );
        }

        await connectDB();

        const existingAdmin = await User.findOne({
            accountKey: "SUPER_ADMIN",
        });

        if (existingAdmin) {
            console.log("Super Admin already exists. No new account created.");
            return;
        }

        await User.create({
            accountKey: "SUPER_ADMIN",
            name: SUPER_ADMIN_NAME,
            email: SUPER_ADMIN_EMAIL,
            password: SUPER_ADMIN_PASSWORD,
            role: "super_admin",
        });

        console.log("Super Admin created successfully.");
    } catch (error) {
        console.error("Super Admin Seed Error:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seedSuperAdmin();
