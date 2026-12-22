import { Request, Response } from "express";
import Product from "../../models/product.model";

export const getDashboardStats = async( req:Request, res:Response) => {
    try {
        const[ totalProducts, activeProducts, inactiveProducts, categories, recentProducts ] = await Promise.all([ 
            Product.countDocuments(), 
            Product.countDocuments({status:true}),
            Product.countDocuments({status:false}),
            Product.distinct("category"),
            Product.find().sort({ createdAt:-1 }).limit(5).select("name category status createdAt image price")
        ])

        res.status(200).json({ success: true, data: {totalProducts, activeProducts, inactiveProducts, totalCategories: categories.length, recentProducts}})
    
    } catch (error) {
        console.error("Dashboard error:", error)
        
        res.status(500).json({ success: true, message: "Failed to fetch dashboard data"})
    }
}