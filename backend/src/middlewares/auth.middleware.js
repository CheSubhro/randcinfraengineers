import jwt from "jsonwebtoken";
import {User} from "../models/user.model.js";

const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader?.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Authentication required",
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

        const admin = await User.findById(decoded.sub);

        if (!admin || admin.tokenVersion !== decoded.ver) {
            return res.status(401).json({
                success: false,
                message: "Session expired. Please login again.",
            });
        }

        req.admin = admin;

        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired access token",
        });
    }
};

export default protect;
