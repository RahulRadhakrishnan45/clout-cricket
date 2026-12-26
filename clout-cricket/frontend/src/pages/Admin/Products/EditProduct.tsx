import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import ProductForm from "../../../components/Products/ProductForm";

import type { Product } from "../../../types/product.types";

import { tokenService, handleUnauthorized } from "../../../services/token.service";

import toast from "react-hot-toast";

import "./AddProduct.css";

const API_URL = `${import.meta.env.VITE_API_URL}/admin/products`;

const EditProduct = () => {

  const navigate = useNavigate();

  const { id } = useParams<{ id: string }>();

  const [product, setProduct] = useState<Product | null>(null);

  const [loading, setLoading] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch existing product
  useEffect(() => {

    const fetchProduct = async () => {

      try {

        const token = tokenService.getAccessToken();

        if(!token) {
            handleUnauthorized(navigate);
            return;
        }

        const response = await fetch(`${API_URL}/${id}` , {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if(response.status === 401) {
            handleUnauthorized(navigate);
            return;
        }

        if (!response.ok) {
          throw new Error("Failed to fetch product");
        }

        const result = await response.json();

        setProduct(result.product ?? result.data ?? result);

      } catch (error) {

        console.error("Fetch product error:", error);

        alert("Unable to load product");

        navigate("/admin/products");

      } finally {
        setLoading(false);
      }

    };

    if (id) {
      fetchProduct();
    }

  }, [id, navigate]);

  // Update product
  const handleSubmit = async (
    data: Omit<Product, "_id" | "image"> & {
      image: File[];
      existingImages: Product["image"];
    }
  ) => {

    if (!id) return;

    try {

      setIsSubmitting(true);

      const formData = new FormData();

      formData.append("name", data.name);

      formData.append("price", data.price.toString());

      formData.append("category", data.category);

      formData.append("brand", data.brand);

      formData.append("status", data.status.toString());

      formData.append(
        "existingImages",
        JSON.stringify(
          data.existingImages.map((image) => image.public_id)
        )
      );

      data.image.forEach((file) => {
        formData.append("images", file);
      });

      const token = tokenService.getAccessToken()

      if(!token) {
        handleUnauthorized(navigate);
        return;
      }

      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if(response.status === 401) {
        handleUnauthorized(navigate);
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Product update failed");
      }

      toast.success("Product updated successfully!");

      navigate("/admin/products");

    } catch (error) {

      console.error("Update product error:", error);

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

  if (loading) {
    return <p>Loading product...</p>;
  }

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (

    <div className="add-product-page">

      <div className="add-product-header">

        <p>
          Update product details in your Clout Cricket store.
        </p>

      </div>

      <ProductForm
        initialData={product}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isSubmitting={isSubmitting}
      />

    </div>

  );
};

export default EditProduct;