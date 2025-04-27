import express from "express";
import { dbConnect } from "./utils/features.js";
import { errorMiddleware } from "./middlewares/error.js";
import NodeCache from "node-cache";
import dotenv from "dotenv";
import morgan from "morgan";
import Stripe from "stripe";
import cors from "cors";

// Routes Importing
import userRoute from "./routes/user.js";
import productRoute from "./routes/product.js";
import OrderRoute from "./routes/order.js";
import paymentRoute from "./routes/payment.js";
import adminRoute from "./routes/statistics.js";

dotenv.config({
  path: "./.env",
});
//db connect
const MongoURI = process.env.MONGO_URI || "";
const stripeKey = process.env.STRIPE_KEY || "";
dbConnect(MongoURI);

export const stripe = new Stripe(stripeKey);

export const nodeCache = new NodeCache();

const port = process.env.PORT || 8080;
const app = express();

app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

app.get("/", (req, res) => {
  res.send("API Working with ");
});

// Using Routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/product", productRoute);
app.use("/api/v1/order", OrderRoute);
app.use("/api/v1/payment", paymentRoute);
app.use("/api/v1/dashboard", adminRoute);

app.use("/uploads", express.static("uploads"));
app.use(errorMiddleware);

app.listen(port, () => {
  console.log(`Server is working on http://localhost:${port}`);
});
