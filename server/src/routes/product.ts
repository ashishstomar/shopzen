import { Router } from "express";
import { newProduct } from "../controllers/product.js";
import { forAdmin } from "../middlewares/auth.js";
import { singleUpload } from "../middlewares/multer.js";

const app = Router();

//create New Product - /api/v1/product/new
app.post("/new", forAdmin, singleUpload, newProduct);

export default app;
