import express from "express"
import { getDashboardStats } from "../controllers/admin/dashboard.controller"
 import { verifyAdmin } from "../middlewares/auth.middleware"

const router = express.Router()

router.get("/", verifyAdmin, getDashboardStats)

export default router