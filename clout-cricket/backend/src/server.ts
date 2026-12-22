import "dotenv/config";
import express from "express";
import cors from "cors";

import connectDB from "./config/db";
import productRoutes from "./routes/product.routes";
import dashboardRoutes from "./routes/dashboard.routes"


const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/admin/products", productRoutes);
app.use("/admin/dashboard", dashboardRoutes)


// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();