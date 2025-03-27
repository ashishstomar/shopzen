import { TryCatch } from "../middlewares/error";
import { NewOrderRequestBody } from "../types/types";
import { Order } from "../models/order";
import { cacheInvalidate, reduceStock } from "../utils/features";
import ErrorHandler from "../utils/utility-class";
import { Request } from "express";
import { nodeCache } from "../app";

export const newOrder = TryCatch(
  async (req: Request<{}, {}, NewOrderRequestBody>, res, next) => {
    const {
      shippingInfo,
      orderItems,
      user,
      subtotal,
      tax,
      shippingCharges,
      discount,
      total,
    } = req.body;

    if (
      !shippingInfo ||
      !Array.isArray(orderItems) ||
      orderItems.length === 0 ||
      !user ||
      subtotal == null ||
      subtotal <= 0 ||
      tax == null ||
      tax < 0 ||
      shippingCharges == null ||
      shippingCharges < 0 ||
      discount == null ||
      discount < 0 ||
      total == null ||
      total <= 0
    ) {
      return next(
        new ErrorHandler("All fields are required and must be valid", 400)
      );
    }

    await Order.create({
      shippingInfo,
      orderItems,
      user,
      subtotal,
      tax,
      shippingCharges,
      discount,
      total,
    });

    await reduceStock(orderItems);

    await cacheInvalidate({ product: true, order: true, admin: true });

    res.status(201).json({
      success: true,
      message: "Order Placed Successfully!",
    });
  }
);

export const myOrders = TryCatch(async (req, res, next) => {
  const { id: user } = req.query;
  const key = `order-info-${user}`;
  let orders = [];

  if (nodeCache.has(key)) orders = JSON.parse(nodeCache.get(key) as string);
  else {
    orders = await Order.find({ user });
    nodeCache.set(key, JSON.stringify(orders));
  }

  return res.status(200).json({
    success: true,
    orders,
  });
});

export const allOrders = TryCatch(async (req, res, next) => {
  const key = `all-orders`;
  let orders = [];

  if (nodeCache.has(key)) orders = JSON.parse(nodeCache.get(key) as string);
  else {
    orders = await Order.find().populate("user", "name");
    nodeCache.set(key, JSON.stringify(orders));
  }

  return res.status(200).json({
    success: true,
    orders,
  });
});
