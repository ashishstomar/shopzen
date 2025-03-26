import mongoose from "mongoose";
import { CacheInvalidateType, OrderItemType } from "../types/types";
import { nodeCache } from "../app";
import { Product } from "../models/product";

export const dbConnect = (mongoURI: string) => {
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

export const reduceStock = async (orderItems: OrderItemType[]) => {
  for (let i = 0; i < orderItems.length; i++) {
    const order = orderItems[i];
    const product = await Product.findById(order.productId);

    if (!product) throw new Error("Product Doesn't Exist");

    product.stock -= order.quantity;

    await product.save();
  }
};
