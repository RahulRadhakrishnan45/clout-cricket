import express from "express";
import { addProduct, getProducts, getProductById, toggleProductStatus, deleteProduct, updateProduct } from "../controllers/admin/product.controller";
import upload from "../middlewares/upload";
import { verifyAdmin } from "../middlewares/auth.middleware";

const router = express.Router();

router.post("/", verifyAdmin, upload.array("images", 3), addProduct);
router.get("/", verifyAdmin, getProducts);
router.get("/:id", verifyAdmin, getProductById);
router.delete("/:id", verifyAdmin, deleteProduct)
router.patch("/:id",  verifyAdmin, toggleProductStatus)
router.put("/:id", verifyAdmin, upload.array("images", 3), updateProduct)

export default router;