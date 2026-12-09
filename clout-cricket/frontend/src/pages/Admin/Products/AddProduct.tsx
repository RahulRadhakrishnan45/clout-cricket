import { useNavigate } from "react-router-dom";

import ProductForm from "../../../components/Products/ProductForm";

import "./AddProduct.css";

const AddProduct = () => {

  const navigate = useNavigate();

  const handleSubmit = (data: any) => {
    console.log("Product Data:", data);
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
      />

    </div>
  );
};

export default AddProduct;