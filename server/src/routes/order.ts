import { Router } from "express";
import {
  allOrders,
  deleteOrder,
  getSingleOrder,
  myOrders,
  newOrder,
  processOrder,
} from "../controllers/order";
import { forAdmin } from "../middlewares/auth";

const app = Router();

//new order create route-  /api/v1/order/new
app.post("/new", newOrder);

//order info route-  /api/v1/order/info
app.get("/info", myOrders);

//all orders info route-  /api/v1/order/all
app.get("/all", forAdmin, allOrders);

//route chaining
app
  .route("/:id")
  .get(getSingleOrder)
  .put(forAdmin, processOrder)
  .delete(forAdmin, deleteOrder);

export default app;
