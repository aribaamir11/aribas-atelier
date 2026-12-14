const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["abaya", "chadar", "hijab", "formal-hijab", "coord-set", "accessory"],
      index: true,
    },
    subCategory: {
      type: String,
      default: "",
      index: true,
    },
    price: {
      type: Number,
      required: true,
    },
    originalPrice: {
      type: Number,
    },
    img: {
      type: String,
      required: true,
    },
    images: {
      type: [String],
      default: [],
    },
    fabric: {
      type: String,
      default: "Premium Dubai Nida",
    },
    color: {
      type: String,
      default: "Classic",
    },
    occasion: {
      type: String,
      default: "Daily & Formal",
    },
    styleTags: {
      type: [String],
      default: [],
    },
    sizes: {
      type: [String],
      default: ["54", "56", "58"],
    },
    description: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      default: 4.8,
    },
    reviewsCount: {
      type: Number,
      default: 24,
    },
    isBestSeller: {
      type: Boolean,
      default: false,
    },
    isNewArrival: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
