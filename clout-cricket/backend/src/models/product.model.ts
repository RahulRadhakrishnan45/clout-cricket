import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
    name: string;
    price: number;
    image: {
        url: string;
        public_id: string;
    }[];
    category: string;
    brand: string;
    status: boolean;
}

const productSchema = new Schema<IProduct>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        price: {
            type: Number,
            required: true,
            min: 1,
        },

        image: [
            {
                url: {
                    type: String,
                    required: true,
            },
                public_id: {
                    type: String,
                    required: true,
                },
            },
        ],

        category: {
            type: String,
            required: true,
            trim: true,
        },

        brand: {
            type: String,
            required: true,
            trim: true,
        },

        status: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

const Product = mongoose.model<IProduct>(
    "Product",
    productSchema
);

export default Product;