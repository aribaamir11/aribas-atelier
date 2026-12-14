const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

const COMPLEMENTARY_CATEGORY = {
  abaya: "formal-hijab",
  "formal-hijab": "abaya",
  hijab: "abaya",
  chadar: "hijab",
  "coord-set": "hijab",
  accessory: "formal-hijab",
};

function scoreSimilarity(target, candidate) {
  let score = 0;

  if (candidate.category === target.category) {
    score += 35;
  } else if (COMPLEMENTARY_CATEGORY[target.category] === candidate.category) {
    score += 24;
  }

  const targetTags = new Set(target.styleTags || []);
  const sharedTags = (candidate.styleTags || []).filter((t) => targetTags.has(t));
  if (sharedTags.length > 0) {
    score += sharedTags.length * 14;
  }

  if (target.occasion && candidate.occasion === target.occasion) {
    score += 18;
  }

  if (target.fabric && candidate.fabric === target.fabric) {
    score += 14;
  }

  if (target.color && candidate.color === target.color) {
    score += 10;
  }

  if (target.price > 0 && candidate.price > 0) {
    const ratio = Math.abs(target.price - candidate.price) / target.price;
    if (ratio <= 0.35) score += 10;
  }

  score += (candidate.rating || 4.5) * 1.5;
  if (candidate.isBestSeller) score += 4;

  return Math.round(score);
}

// GET /api/products
router.get("/", async (req, res) => {
  try {
    const {
      category,
      subCategory,
      fabric,
      occasion,
      search,
      bestSeller,
      newArrival,
      sort,
    } = req.query;

    const filter = {};
    if (category && category !== "all") filter.category = category;
    if (subCategory && subCategory !== "all") {
      if (subCategory === "Best Seller") filter.isBestSeller = true;
      else if (subCategory === "Special Price") filter.originalPrice = { $exists: true };
      else filter.subCategory = new RegExp(subCategory.trim(), "i");
    }
    if (fabric && fabric !== "all") filter.fabric = fabric;
    if (occasion && occasion !== "all") filter.occasion = occasion;
    if (bestSeller === "true") filter.isBestSeller = true;
    if (newArrival === "true") filter.isNewArrival = true;
    if (search && search.trim()) {
      const rx = new RegExp(search.trim(), "i");
      filter.$or = [
        { name: rx },
        { fabric: rx },
        { color: rx },
        { occasion: rx },
        { subCategory: rx },
        { styleTags: rx },
      ];
    }

    let sortObj = { isBestSeller: -1, createdAt: 1 };
    if (sort === "price_asc") sortObj = { price: 1 };
    else if (sort === "price_desc") sortObj = { price: -1 };
    else if (sort === "rating") sortObj = { rating: -1, reviewsCount: -1 };

    const products = await Product.find(filter).sort(sortObj);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/products/recommendations?name=...&category=...&limit=4
router.get("/recommendations", async (req, res) => {
  try {
    const { id, slug, name, category, limit = 4 } = req.query;
    const maxItems = Math.min(Number(limit) || 4, 8);

    const allProducts = await Product.find({});
    if (allProducts.length === 0) {
      return res.json([]);
    }

    let target = null;
    if (id && mongoose.Types.ObjectId.isValid(id)) {
      target = allProducts.find((p) => String(p._id) === id);
    }
    if (!target && slug) {
      target = allProducts.find((p) => p.slug === slug.toLowerCase());
    }
    if (!target && name) {
      target = allProducts.find(
        (p) => p.name.toLowerCase() === name.trim().toLowerCase()
      );
    }

    if (!target) {
      const guessedCat =
        category ||
        (name && name.toLowerCase().includes("chadar")
          ? "chadar"
          : name && name.toLowerCase().includes("co-ord")
          ? "coord-set"
          : name && name.toLowerCase().includes("formal")
          ? "formal-hijab"
          : name && name.toLowerCase().includes("hijab")
          ? "hijab"
          : "abaya");
      target = {
        _id: null,
        name: name || "",
        category: guessedCat,
        price: 3500,
        styleTags: name ? name.toLowerCase().split(/\s+/) : [],
      };
    }

    const candidates = allProducts.filter(
      (p) => String(p._id) !== String(target._id) && p.name !== target.name
    );

    const ranked = candidates
      .map((candidate) => ({
        ...candidate.toObject(),
        aiScore: scoreSimilarity(target, candidate),
      }))
      .sort((a, b) => b.aiScore - a.aiScore)
      .slice(0, maxItems);

    res.json(ranked);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/products/:idOrSlug
router.get("/:idOrSlug", async (req, res) => {
  try {
    const { idOrSlug } = req.params;
    let product = null;

    if (mongoose.Types.ObjectId.isValid(idOrSlug)) {
      product = await Product.findById(idOrSlug);
    }
    if (!product) {
      product = await Product.findOne({
        $or: [
          { slug: idOrSlug.toLowerCase() },
          { name: new RegExp(`^${idOrSlug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") },
        ],
      });
    }

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
