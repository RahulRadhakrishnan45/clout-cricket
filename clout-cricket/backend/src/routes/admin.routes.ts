import express from "express";

import productRoutes from "./product.routes";
import dashboardRoutes from "./dashboard.routes";

import { adminLogin } from "../controllers/admin/auth.controller";

const router = express.Router();

router.post("/login", adminLogin);

router.use("/products", productRoutes);

router.use("/dashboard", dashboardRoutes);

export default router;