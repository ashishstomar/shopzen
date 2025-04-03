import { Router } from "express";
import {
  allCoupons,
  applyDiscount,
  createPaymentIntent,
  deleteCoupon,
  newCoupon,
} from "../controllers/payment";
import { forAdmin } from "../middlewares/auth";

const app = Router();

// route-  /api/v1/payment/create
app.post("/create", createPaymentIntent);

// route-  /api/v1/payment/coupon/new
app.post("/coupon/new", forAdmin, newCoupon);

// route-  /api/v1/payment/discount
app.get("/discount", applyDiscount);

// route-  /api/v1/payment/coupon/all
app.get("/coupon/all", forAdmin, allCoupons);

// route-  /api/v1/payment/coupon/:id
app.delete("/coupon/:id", forAdmin, deleteCoupon);

export default app;
