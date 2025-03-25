import { Router } from "express";
import {
  getAdminProducts,
  getCategories,
  getLatestProducts,
  newProduct,
} from "../controllers/product.js";
import { forAdmin } from "../middlewares/auth.js";
import { singleUpload } from "../middlewares/multer.js";

const app = Router();

//create New Product - /api/v1/product/new
app.post("/new", forAdmin, singleUpload, newProduct);

//get last 10 latest products - /api/v1/product/latest
app.get("/latest", getLatestProducts);

//get all unique product categories (user) - /api/v1/product/categories
app.get("/categories", getCategories);

//get all latest products (admin) - /api/v1/product/admin/products
app.get("/admin-products", forAdmin, getAdminProducts);

export default app;
