import type { Product, ProductImage } from "../../types/product.types";
import {
  PRODUCT_CATEGORIES,
  PRODUCT_BRANDS,
} from "../../constants/productConstants";

import { useState, useEffect, useMemo } from "react";
import "./ProductForm.css";
import toast from "react-hot-toast";

interface ProductFormProps {
  initialData?: Product;
  onSubmit: (
    data: Omit<Product, "_id" | "image"> & {
      image: File[];
      existingImages: ProductImage[];
    }
  ) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
}

const ProductForm = ({
  initialData,
  onSubmit,
  onCancel,
  isSubmitting = false,
}: ProductFormProps) => {

  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    price: initialData?.price?.toString() || "",
    category: initialData?.category || "",
    brand: initialData?.brand || "",
    status: initialData?.status ?? true,
  });

  const [existingImages, setExistingImages] = useState<ProductImage[]>(initialData?.image || [] );
  const [images, setImages] = useState<File[]>([]);

  // Create preview URLs for selected images
  const previews = useMemo(() => {
    return images.map((file) => URL.createObjectURL(file));
  }, [images]);

  useEffect(() => {
    return () => {
      previews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previews]);


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle multiple image selection
  const handleImageChange = (
  e: React.ChangeEvent<HTMLInputElement>
) => {
  const selectedFiles = Array.from(e.target.files || []);

  if (selectedFiles.length === 0) return;

  const validFiles: File[] = [];

  for (const file of selectedFiles) {

    if (!file.type.startsWith("image/")) {
      alert(`${file.name} is not a valid image.`);
      continue;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert(`${file.name} exceeds the 5MB limit.`);
      continue;
    }

    validFiles.push(file);
  }

  setImages((prev) => {
    const remainingSlots = 3 - existingImages.length - prev.length;

    if (remainingSlots <= 0) {
      alert("You can upload a maximum of 3 images.");
      return prev;
    }

    if (validFiles.length > remainingSlots) {
      alert("You can upload a maximum of 3 images.");
    }

    return [
      ...prev,
      ...validFiles.slice(0, remainingSlots),
    ];
  });

  e.target.value = "";
};

  // Remove individual image
  const handleRemoveImage = (index: number) => {
    setImages((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const handleRemoveExistingImage = (public_id: string) => {
    setExistingImages((prev) => prev.filter((image) => image.public_id !== public_id));
  };

  const handleStatusToggle = () => {
    setFormData((prev) => ({
      ...prev,
      status: !prev.status,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (images.length === 0 && existingImages.length === 0) {
      toast.error("Please upload at least one product image.");
      return;
    }

    onSubmit({
      name: formData.name.trim(),
      price: Number(formData.price),
      category: formData.category,
      brand: formData.brand,
      status: formData.status,
      image: images,
      existingImages,
    });
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>

      {/* Product Information */}
      <div className="product-form-section">

        <h3 className="product-form-section-title">
          Product Information
        </h3>

        <div className="product-form-grid">

          <div className="product-form-field full-width">
            <label htmlFor="name">Product Name *</label>

            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter product name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="product-form-field">
            <label htmlFor="brand">Brand *</label>

            <select
              id="brand"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              required
            >
              <option value="">Select Brand</option>

              {PRODUCT_BRANDS.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          <div className="product-form-field">
            <label htmlFor="category">Category *</label>

            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>

              {PRODUCT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="product-form-field">
            <label htmlFor="price">Price (₹) *</label>

            <input
              type="number"
              id="price"
              name="price"
              placeholder="Enter price"
              min="1"
              step="0.01"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>

        </div>
      </div>

      {/* Product Images */}
      <div className="product-form-section">

        <h3 className="product-form-section-title">
          Product Images
        </h3>

        <p className="product-image-description">
          Upload up to 3 product images. PNG, JPG or WEBP.
          Maximum size: 5MB per image.
        </p>

        {/* Image Upload Button */}
        <div className="product-image-upload-content">

          <label htmlFor="product-images" className="image-upload-btn">
            + Add Images
          </label>

          <input
            type="file"
            id="product-images"
            accept="image/png,image/jpeg,image/webp"
            multiple
            onChange={handleImageChange}
            disabled={existingImages.length + images.length >= 3}
          />

          <span className="image-count">
            {existingImages.length + images.length}/3 images selected
          </span>

        </div>

        {/* Image Preview Grid */}
        <div className="product-image-preview-grid">

  {/* Existing Cloudinary Images */}
  {existingImages.map((image, index) => (

    <div className="product-image-preview-card"
      key={image.public_id}
    >

      <img
        src={image.url}
        alt={`Existing product image ${index + 1}`}
      />

      <button
        type="button"
        className="remove-image-btn"
        onClick={() => handleRemoveExistingImage(image.public_id)}
      >
        ×
      </button>

      <span className="image-preview-label">
        Existing Image {index + 1}
      </span>

    </div>

  ))}

  {/* Newly Selected Images */}
  {previews.map((preview, index) => (

    <div
      className="product-image-preview-card"
      key={preview}
    >

      <img
        src={preview}
        alt={`New product image ${index + 1}`}
      />

      <button
        type="button"
        className="remove-image-btn"
        onClick={() => handleRemoveImage(index)}
      >
        ×
      </button>

      <span className="image-preview-label">
        New Image {index + 1}
      </span>

    </div>

  ))}

  {existingImages.length === 0 && images.length === 0 && (
    <div className="image-placeholder">
      <p>No images selected</p>
    </div>
  )}

</div>

      </div>

      {/* Product Status */}
      <div className="product-form-section">

        <div className="product-status-container">

          <div>
            <h3 className="product-form-section-title">
              Product Status
            </h3>

            <p className="product-status-description">
              Control whether this product is visible to customers.
            </p>
          </div>

          <div className="product-status-control">

            <span className={formData.status ? "active" : "inactive"}>
              {formData.status ? "Active" : "Inactive"}
            </span>

            <button
              type="button"
              className={`status-toggle ${
                formData.status ? "enabled" : ""
              }`}
              onClick={handleStatusToggle}
              aria-label="Toggle product status"
              aria-pressed={formData.status}
            >
              <span />
            </button>

          </div>

        </div>

      </div>

      {/* Form Actions */}
      <div className="product-form-actions">

        <button
          type="button"
          className="product-cancel-btn"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="product-submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? "Saving..."
            : initialData
              ? "Update Product"
              : "Save Product"}
        </button>

      </div>

    </form>
  );
};

export default ProductForm;
