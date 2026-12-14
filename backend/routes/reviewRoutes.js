const express = require("express");
const Review = require("../models/Review");

const router = express.Router();

const DEFAULT_REVIEWS = [
  {
    name: "Ayesha Khan",
    city: "Lahore",
    productName: "Rosewood Embroidered Cuff Abaya",
    rating: 5,
    comment:
      "The fabric falls so gracefully and the cuff embroidery looks even neater in person. Very comfortable for long wear.",
  },
  {
    name: "Hira Mansoor",
    city: "Karachi",
    productName: "Champagne Rose Formal Hijab",
    rating: 5,
    comment:
      "Soft, breathable, and stays pinned without slipping. Loved how neatly it arrived in the box.",
  },
  {
    name: "Zainab Siddiqui",
    city: "Islamabad",
    productName: "Sage Botanical Embroidered Abaya",
    rating: 5,
    comment:
      "Minimal, modest, and not heavy at all. The size 54 length fit my height accurately.",
  },
  {
    name: "Fatima Tariq",
    city: "Rawalpindi",
    productName: "Umrah White Cotton Chadar",
    rating: 5,
    comment:
      "Completely opaque and airy. Used it daily during travel and it barely wrinkles.",
  },
];

// GET /api/reviews
router.get("/", async (req, res) => {
  try {
    let reviews = await Review.find({}).sort({ createdAt: -1 }).limit(12);
    if (reviews.length === 0) {
      reviews = await Review.insertMany(DEFAULT_REVIEWS);
    }
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/reviews
router.post("/", async (req, res) => {
  try {
    const { name, city, productName, rating, comment } = req.body;
    if (!name || !comment) {
      return res.status(400).json({ message: "Name and feedback message are required" });
    }
    const review = await Review.create({
      name: name.trim(),
      city: (city || "Pakistan").trim(),
      productName: (productName || "General Store").trim(),
      rating: Math.min(5, Math.max(1, Number(rating) || 5)),
      comment: comment.trim(),
    });
    res.status(201).json({ message: "Thank you for your feedback!", review });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
