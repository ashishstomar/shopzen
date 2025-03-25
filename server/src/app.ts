import dotenv from "dotenv";
dotenv.config();
import express from "express";
import { dbConnect } from "./utils/features.js";
import { errorMiddleware } from "./middlewares/error.js";
import NodeCache from "node-cache";
// Routes Importing
import userRoute from "./routes/user.js";
import productRoute from "./routes/product.js";

//db connect
dbConnect();

export const nodeCache = new NodeCache();

const port = 8080;
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Working with ");
});

// Using Routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/product", productRoute);

app.use("/uploads", express.static("uploads"));
app.use(errorMiddleware);

app.listen(port, () => {
  console.log(`Server is working on http://localhost:${port}`);
});
