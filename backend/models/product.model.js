import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Missing name"],
    },
    price: {
      type: Number,
      required: [true, "Missing price"],
    },
    image: {
      type: String,
      required: [true, "Missing image"],
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
