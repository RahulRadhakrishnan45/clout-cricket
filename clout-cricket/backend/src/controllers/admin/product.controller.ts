import { Request, Response } from "express";
import mongoose from "mongoose";
import Product from "../../models/product.model.js";
import uploadToCloudinary from "../../utils/cloudinaryUpload.js";
import cloudinary from "../../config/cloudinary.js";
import { getPagination } from "../../utils/pagination.js";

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

export const getProducts = async (req: Request, res: Response) => {
  try {
    const { currentPage, limit, skip } = getPagination({
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 9,
    });

    const search = req.query.search?.toString().trim();

    const filter = search? {
      name: {
        $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        $options: "i",
      },
    } : {};

    const [products, totalProducts] = await Promise.all([
      Product.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Product.countDocuments(),
    ]);

    const totalPages = Math.ceil(totalProducts / limit);

    return res.status(200).json({
      success: true,
      products,
      pagination: {
        currentPage,
        totalPages,
        totalProducts,
        limit,
        hasNextPage: currentPage < totalPages,
        hasPrevPage: currentPage > 1,
      },
    });
  } catch (error) {
    console.error("Error fetching products:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
};

export const getProductById = async (req: Request<{ id:string }>, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid product ID" });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    return res.status(200).json({ success: true, product });
  } catch (error) {
    console.error("Error fetching product:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch product" });
  }
};

export const toggleProductStatus = async (req:Request, res:Response) => {
  try {
    const product = await Product.findById(req.params.id);

    if(!product) return res.status(404).json({message:"Product not found"});

    product.status = !product.status;

    await product.save();

    return res.status(200).json({message:"Product status updated",product})
  } catch (error) {
    return res.status(500).json({message:"Something went wrong"});
  }
}

export const deleteProduct = async(req:Request, res:Response) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if(!product) return res.status(404).json({message:"Product not found"});

    return res.status(200).json({message:"Product deleted successfully"});
  } catch (error) {
    return res.status(500).json({message:"Something went wrong"});
  }
}

export const updateProduct = async( req:Request, res:Response) => {
  let uploadedPublicIds: string[] = [];
  try {
    const {id} = req.params;
    const {name, price, category, brand, status} = req.body;

    const files = req.files as Express.Multer.File[] | undefined;

    const product = await Product.findById(id);

    if(!product) return res.status(404).json({message:"Product not found"});

    let requestedPublicIds: string[] = product.image.map((image) => image.public_id);

    if(req.body.existingImages !== undefined) {
      const parsedImages = JSON.parse(req.body.existingImages);

      if(!Array.isArray(parsedImages) || !parsedImages.every((id) => typeof id === "string")) {
        return res.status(400).json({ success:false, message:"Invalid existing images"});
      }

      requestedPublicIds = parsedImages;
    }

    const existingImages = product.image.filter((image) => requestedPublicIds.includes(image.public_id));

    if(existingImages.length + (files?.length || 0) >3) {
      return res.status(400).json({success:false, message:"Maximun 3 product images allowed"});
    }

    if(existingImages.length === 0 && (!files || files?.length === 0)) {
      return res.status(400).json({ success:false, message:"At least one product image is required"});
    }

    const uploadedImages = files?.length ? await Promise.all(
      files.map(async (File) => {
        const result = await uploadToCloudinary(File.buffer);

        uploadedPublicIds.push(result.public_id);

        return {url: result.secure_url, public_id: result.public_id};
      })
    ): [];

    if(name !== undefined) product.name = name;

    if(price !== undefined) {
      const parsedPrice = Number(price)

      if(!Number.isFinite(parsedPrice) || parsedPrice <=0) {
        throw new Error("Invalid product price");
      }

      product.price = parsedPrice;
    }
    
    if (category !== undefined) product.category = category;
    
    if (brand !== undefined) product.brand = brand;
    
    if (status !== undefined) {
      product.status = status === "true" || status === true;
    }

    const oldImages = product.image;

    product.image = [...existingImages, ...uploadedImages];

    await product.save();

    const removedImages = oldImages.filter((image) => !existingImages.some((existing) => existing.public_id === image.public_id));

    await Promise.allSettled(removedImages.map((image) => cloudinary.uploader.destroy(image.public_id)));

    return res.status(200).json({success: true, message:"Product updated successfully",product});

  } catch (error) {
    console.error("Update product error:", error);

    if(uploadedPublicIds.length > 0) {
      await Promise.allSettled(uploadedPublicIds.map((publicId) => cloudinary.uploader.destroy(publicId)));
    }

     return res.status(500).json({message:"Internal server error"});
  }
}