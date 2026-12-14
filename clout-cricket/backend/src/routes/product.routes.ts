import express from "express";
import { addProduct } from "../controllers/admin/product.controller";
import upload from "../middlewares/upload";

const router = express.Router();

router.post("/", upload.array("images", 3), addProduct);

export default router;
