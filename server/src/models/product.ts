import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please enter name"],
    },
    photo: {
      type: String,
      required: [true, "Please select photo"],
    },
    price: {
      type: Number,
      required: [true, "Please enter price"],
    },
    stock: {
      type: Number,
      required: [true, "Please select stock"],
    },
    category: {
      type: String,
      required: [true, "Please enter category"],
    },
  },
  { timestamps: true }
);

export const Product = mongoose.model("Product", schema);
