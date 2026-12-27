import "dotenv/config";
import bcrypt from "bcrypt";
import mongoose from "mongoose";

import connectDB from "../config/db";
import Admin from "../models/admin.model";

const createAdmin = async () => {
    try {
        // Connect to MongoDB
        await connectDB();

        const username = process.env.ADMIN_USERNAME;
        const password = process.env.ADMIN_PASSWORD;

        if (!username || !password) {
            throw new Error("Admin credentials are missing in .env");
        }

        // Check whether admin already exists
        const existingAdmin = await Admin.findOne({ username });

        if (existingAdmin) {
            console.log("Admin already exists!");
            return;
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create admin
        const admin = await Admin.create({
            username,
            password: hashedPassword,
            role: "admin"
        });

        console.log("Admin created successfully!");
        console.log("Admin ID:", admin._id);
        console.log("Username:", admin.username);

    } catch (error) {
        console.error("Error creating admin:", error);

    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();  