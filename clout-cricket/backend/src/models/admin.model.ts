import mongoose, { Schema, Document } from "mongoose";

export interface IAdmin extends Document {
    username: string;
    password: string;
    role: string;
}

const adminSchema = new Schema<IAdmin>(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        password: {
            type: String,
            required: true
        },

        role: {
            type: String,
            default: "admin"
        }
    },
    {
        timestamps: true
    }
);

const Admin = mongoose.model<IAdmin>("Admin", adminSchema);

export default Admin;