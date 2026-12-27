import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const adminLogin = async (req: Request, res: Response) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: "Username and password are required"
            });
        }

        const adminUsername = process.env.ADMIN_USERNAME;
        const adminPasswordHash = process.env.ADMIN_PASSWORD;

        const accessSecret = process.env.JWT_ACCESS_SECRET;
        const refreshSecret = process.env.JWT_REFRESH_SECRET;

        if (!adminUsername || !adminPasswordHash || !accessSecret || !refreshSecret) {
            throw new Error("Authentication environment variables missing");
        }

        // Check username
        if (username !== adminUsername) {
            return res.status(401).json({
                success: false,
                message: "Invalid username"
            });
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(
            password,
            adminPasswordHash
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }

        // Generate Access Token
        const accessToken = jwt.sign(
            {
                username: adminUsername,
                role: "admin"
            },
            accessSecret,
            {
                expiresIn: "15m"
            }
        );

        // Generate Refresh Token
        const refreshToken = jwt.sign(
            {
                username: adminUsername,
                role: "admin"
            },
            refreshSecret,
            {
                expiresIn: "7d"
            }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            accessToken,
            refreshToken
        });

    } catch (error) {
        console.error("Admin login error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};