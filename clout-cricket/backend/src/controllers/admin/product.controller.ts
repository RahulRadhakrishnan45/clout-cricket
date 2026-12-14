import { Request, Response } from "express";
import Product from "../../models/product.model.js";
import uploadToCloudinary from "../../utils/cloudinaryUpload.js";
import cloudinary from "../../config/cloudinary.js";

// Create a new product
export const addProduct = async (req: Request, res: Response) => {
  let uploadedPublicIds: string[] = [];

  try {
    const { name, price, category, brand, status } = req.body;

    const files = req.files as Express.Multer.File[] | undefined;

    // Validate uploaded images
    if (!files || files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Product image is required",
      });
    }

    // Upload images to Cloudinary
    const uploadedImages = await Promise.all(
      files.map(async (file) => {
        const result = await uploadToCloudinary(file.buffer);

        return {
          url: result.secure_url,
          public_id: result.public_id,
        };
      }),
    );

    uploadedPublicIds = uploadedImages.map((image) => image.public_id);

    // Create product in MongoDB
    const product = await Product.create({
      name,
      price,
      category,
      brand,
      status: status === undefined ? true : status === "true",
      image: uploadedImages,
    });

    return res.status(201).json({
      success: true,
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    console.error("Error adding product:", error);

    // Rollback uploaded images if product creation fails
    if (uploadedPublicIds.length > 0) {
      await Promise.allSettled(
        uploadedPublicIds.map((publicId) =>
          cloudinary.uploader.destroy(publicId),
        ),
      );
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
