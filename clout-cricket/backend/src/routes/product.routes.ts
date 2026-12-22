import express from "express";
import { addProduct, getProducts, getProductById, toggleProductStatus, deleteProduct, updateProduct } from "../controllers/admin/product.controller";
import upload from "../middlewares/upload";

const router = express.Router();

router.post("/", upload.array("images", 3), addProduct);
router.get("/", getProducts);
router.get("/:id", getProductById);
router.delete("/:id", deleteProduct)
router.patch("/:id",toggleProductStatus)
router.put("/:id", upload.array("images", 3), updateProduct)

export default router;
