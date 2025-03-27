import { Router } from "express";
import { myOrders, newOrder } from "../controllers/order";

const app = Router();

//new order create route-  /api/v1/order/new
app.post("/new", newOrder);

//order info route-  /api/v1/order/info
app.get("/info", myOrders);

export default app;
