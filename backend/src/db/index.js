import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
    try {
        const cleanUri = process.env.MONGODB_URI.replace(/\/+$/, "");
        const hasQuery = cleanUri.includes("?");
        const connectionString = hasQuery
            ? cleanUri.replace("?", `/${DB_NAME}?`)
            : `${cleanUri}/${DB_NAME}`;

        const connectionInstance = await mongoose.connect(connectionString);
        console.log(
            `\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`
        );
    } catch (error) {
        console.log("MONGODB connection FAILED", error);
        process.exit(1);
    }
};

export default connectDB;
