import mongoose from "mongoose";
import { CacheInvalidateType } from "../types/types";
import { nodeCache } from "../app";
import { Product } from "../models/product";
const mongoURI: string = process.env.MONGO_URI || "";

export const dbConnect = () => {
  mongoose
    .connect(mongoURI, {
      dbName: "ShopZen",
    })
    .then((c) => console.log(`DB connected to ${c.connection.host}`))
    .catch((e) => console.log(e));
};

export const cacheInvalidate = async ({
  product,
  order,
  admin,
}: CacheInvalidateType) => {
  if (product) {
    const productKeys: string[] = [
      "latest-products",
      "allProducts",
      "categories",
    ];

    const products = await Product.find({}).select("_id");

    products.forEach((i) => {
      productKeys.push(`product-${i._id}`);
    });

    nodeCache.del(productKeys);
  }
  if (order) {
  }
  if (admin) {
  }
};
