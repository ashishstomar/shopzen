import { Router } from "express";
import { forAdmin } from "../middlewares/auth.js";
import {
  deleteProduct,
  getAdminProducts,
  getAllProducts,
  getCategories,
  getLatestProducts,
  getProduct,
  newProduct,
  updateProduct,
} from "../controllers/product.js";
import { singleUpload } from "../middlewares/multer.js";

const app = Router();

//create New Product - /api/v1/product/new
app.post("/new", forAdmin, singleUpload, newProduct);

//get all products with filters - /api/v1/product/all
app.get("/all", getAllProducts);

//get last 10 latest products - /api/v1/product/latest
app.get("/latest", getLatestProducts);

//get all unique product categories (user) - /api/v1/product/categories
app.get("/categories", getCategories);

//get all latest products (admin) - /api/v1/product/admin/products
app.get("/admin-products", forAdmin, getAdminProducts);

//get, update, delete product
app
  .route("/:id")
  .get(getProduct)
  .put(forAdmin, singleUpload, updateProduct)
  .delete(forAdmin, deleteProduct);

export default app;
