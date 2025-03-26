import { Router } from "express";
import { newOrder } from "../controllers/order";

const app = Router();

//new order create route-  /api/v1/order/new
app.post("/new", newOrder);

export default app;
