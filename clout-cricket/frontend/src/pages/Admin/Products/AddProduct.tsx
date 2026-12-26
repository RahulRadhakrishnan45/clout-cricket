import { useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import { tokenService } from "../../../services/token.service";

import ProductForm from "../../../components/Products/ProductForm";
import type { Product, ProductImage } from "../../../types/product.types";

import "./AddProduct.css";

type ProductFormData = Omit<Product, "_id" | "image"> & {
  image: File[];
  existingImages: ProductImage[];
};

const AddProduct = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: ProductFormData) => {
    try {
      setIsSubmitting(true);

      const formData = new FormData();

      formData.append("name", data.name);
      formData.append("price", data.price.toString());
      formData.append("category", data.category);
      formData.append("brand", data.brand);
      formData.append("status", data.status.toString());
      formData.append("existingImages", JSON.stringify(data.existingImages));

      if (data.image) {
        data.image.forEach((file) => {
          formData.append("images", file);
        });
      }

      const token = tokenService.getAccessToken();

      if(!token) {
        throw new Error('Authentication token not found. Please login again.');
      }

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/admin/products`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const responseText = await response.text();

      console.log("Response status:", response.status);
      console.log("Response body:", responseText);

      let result;

      try {
        result = JSON.parse(responseText);
      } catch {
        throw new Error("Invalid server response. Check API URL and backend logs.");
      }

      if (!response.ok) {
        throw new Error(result.message || "Product upload failed");
      }

      console.log("Multer Response:", result);
      toast.success("Product added successfully")

      navigate("/admin/products");

    } catch (error) {
      console.error("Upload error:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate("/admin/products");
  };

  return (
    <div className="add-product-page">

      <div className="add-product-header">
        <p>
          Add a new product to your Clout Cricket store.
        </p>
      </div>

      <ProductForm
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isSubmitting={isSubmitting}
      />

    </div>
  );
};

export default AddProduct;