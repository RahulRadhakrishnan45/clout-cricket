import jwt, { SignOptions } from "jsonwebtoken";

interface TokenPayload {
    adminId: string;
    role: string;
}

// Generate Access Token
export const generateAccessToken = (admin: TokenPayload) => {

    const secret = process.env.JWT_ACCESS_SECRET;

    if (!secret) {
        throw new Error("JWT_ACCESS_SECRET is missing");
    }

    return jwt.sign(
        {
            adminId: admin.adminId,
            role: admin.role
        },
        secret,
        {
            expiresIn: process.env.JWT_ACCESS_EXPIRES_IN as SignOptions["expiresIn"]
        }
    );
};


// Generate Refresh Token
export const generateRefreshToken = (admin: TokenPayload) => {

    const secret = process.env.JWT_REFRESH_SECRET;

    if (!secret) {
        throw new Error("JWT_REFRESH_SECRET is missing");
    }

    return jwt.sign(
        {
            adminId: admin.adminId
        },
        secret,
        {
            expiresIn: process.env.JWT_REFRESH_EXPIRES_IN as SignOptions["expiresIn"]
        }
    );
};