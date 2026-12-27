import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const verifyAdmin = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        // Get token from request header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access denied. No token provided."
            });
        }

        // Extract token
        const token = authHeader.split(" ")[1];

        if(!token) {
            return res.status(401).json({
                success: false,
                message: "Invalid authorization header."
            })
        }

        // Check JWT secret
        const accessSecret = process.env.JWT_ACCESS_SECRET;

        if(!accessSecret) {
            throw new Error("JWT_ACCESS_SECRET is not configured")
        }

        // Verify token
        const decoded = jwt.verify(
            token,
            accessSecret
        );

        // Attach decoded admin information
        req.admin = decoded;

        next();

    } catch (error) {
        console.error("JWT Verification Error:", error);

    if (error instanceof jwt.TokenExpiredError) {
        return res.status(401).json({
            success: false,
            message: "Access token expired"
        });
    }

    if (error instanceof jwt.JsonWebTokenError) {
        return res.status(401).json({
            success: false,
            message: "Invalid JWT signature or token"
        });
    }

    return res.status(500).json({
        success: false,
        message: "Authentication configuration error"
    });
    }
};