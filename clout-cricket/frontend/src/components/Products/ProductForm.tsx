import type { Product } from "../../types/product.types";
import { PRODUCT_CATEGORIES, PRODUCT_BRANDS } from "../../constants/productConstants";
import { useState } from "react";
import "./ProductForm.css";

interface ProductFormProps {
  initialData?: Product;
  onSubmit: (data: Omit<Product, "_id" | "image"> & {
    image: File | null;
  }) => void;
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


const [image, setImage] = useState<File | null>(null);
const [preview, setPreview] = useState(initialData?.image || "");

const handleChange = (
e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
) => {
const { name, value } = e.target;

setFormData((prev) => ({
  ...prev,
  [name]: value,
}));

};

const handleImageChange = (
e: React.ChangeEvent<HTMLInputElement>
) => {
const file = e.target.files?.[0];

if (!file) return;

if (!file.type.startsWith("image/")) {
  alert("Please select a valid image.");
  e.target.value = "";
  return;
}

if (file.size > 5 * 1024 * 1024) {
  alert("Image size should be less than 5MB.");
  e.target.value = "";
  return;
}

setImage(file);

const imageUrl = URL.createObjectURL(file);
setPreview(imageUrl);

};

const handleStatusToggle = () => {
setFormData((prev) => ({
...prev,
status: !prev.status,
}));
};

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
e.preventDefault();

if (!preview) {
  alert("Please upload a product image.");
  return;
}

onSubmit({
  name: formData.name.trim(),
  price: Number(formData.price),
  category: formData.category,
  brand: formData.brand,
  status: formData.status,
  image,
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

      {/* Product Name */}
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

      {/* Brand */}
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

      {/* Category */}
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

      {/* Price */}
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

  {/* Product Image */}
<div className="product-form-section">
  <h3 className="product-form-section-title">
    Product Image
  </h3>

  <div className="product-image-upload">

    <div className="product-image-preview">
      {preview ? (
        <img src={preview} alt="Product preview" />
      ) : (
        <div className="image-placeholder">
          <p>No image selected</p>
        </div>
      )}
    </div>

    <div className="product-image-upload-content">

      <label htmlFor="product-image">
        Upload Product Image
      </label>

      <p>
        PNG, JPG or WEBP. Maximum file size: 5MB.
      </p>

      <input
        type="file"
        id="product-image"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleImageChange}
      />

      {preview && (
        <button
          type="button"
          className="remove-image-btn"
          onClick={() => {
            setImage(null);
            setPreview(initialData?.image || "");
          }}
        >
          Remove Selected Image
        </button>
      )}

    </div>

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