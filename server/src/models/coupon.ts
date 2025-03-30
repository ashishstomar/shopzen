import mongoose from "mongoose";

const schema = new mongoose.Schema({
  code: {
    type: String,
    required: [true, "Enter the Code"],
    unique: true,
  },
  amount: {
    type: Number,
    required: [true, "Enter the discount amount"],
  },
});

export const Coupon = mongoose.model("Coupon", schema);
