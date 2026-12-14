import axios from "axios";
import { API_BASE_URL } from "./config";
import fallbackProducts from "../products.json";

const PRODUCTS_API = axios.create({
  baseURL: `${API_BASE_URL}/api/products`,
  timeout: 6000,
});

export async function fetchProducts(params = {}) {
  try {
    const res = await PRODUCTS_API.get("/", { params });
    if (Array.isArray(res.data) && res.data.length > 0) {
      return res.data;
    }
  } catch (err) {
    console.warn("Using local products fallback:", err.message);
  }

  let list = [...fallbackProducts];
  if (params.category && params.category !== "all") {
    list = list.filter((p) => p.category === params.category);
  }
  if (params.subCategory && params.subCategory !== "all") {
    if (params.subCategory === "Best Seller") {
      list = list.filter((p) => p.isBestSeller);
    } else if (params.subCategory === "Special Price") {
      list = list.filter((p) => p.originalPrice && p.originalPrice > p.price);
    } else {
      const sub = params.subCategory.toLowerCase();
      list = list.filter(
        (p) => p.subCategory && p.subCategory.toLowerCase() === sub
      );
    }
  }
  if (params.fabric && params.fabric !== "all") {
    list = list.filter((p) => p.fabric === params.fabric);
  }
  if (params.occasion && params.occasion !== "all") {
    list = list.filter((p) => p.occasion === params.occasion);
  }
  if (params.search) {
    const q = params.search.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.fabric && p.fabric.toLowerCase().includes(q)) ||
        (p.color && p.color.toLowerCase().includes(q))
    );
  }
  if (params.sort === "price_asc") list.sort((a, b) => a.price - b.price);
  if (params.sort === "price_desc") list.sort((a, b) => b.price - a.price);
  return list;
}

export async function fetchProductByNameOrSlug({ id, slug, name }) {
  const key = id || slug || name;
  if (!key) return null;

  try {
    const res = await PRODUCTS_API.get(`/${encodeURIComponent(key)}`);
    if (res.data) return res.data;
  } catch {
    // Fallback to local catalog
  }

  return (
    fallbackProducts.find(
      (p) =>
        (slug && p.slug === slug) ||
        (name && p.name.toLowerCase() === name.toLowerCase())
    ) || null
  );
}

export async function fetchRecommendations({ id, slug, name, category, limit = 4 }) {
  try {
    const res = await PRODUCTS_API.get("/recommendations", {
      params: { id, slug, name, category, limit },
    });
    if (Array.isArray(res.data) && res.data.length > 0) {
      return res.data;
    }
  } catch (err) {
    console.warn("Using local recommendation fallback:", err.message);
  }

  const target =
    fallbackProducts.find(
      (p) =>
        (slug && p.slug === slug) ||
        (name && p.name.toLowerCase() === name.toLowerCase())
    ) || { category: category || "abaya", price: 3500, styleTags: [] };

  return fallbackProducts
    .filter((p) => p.name !== target.name)
    .map((p) => {
      let score = 0;
      if (p.category === target.category) score += 35;
      if (p.fabric === target.fabric) score += 15;
      if (p.occasion === target.occasion) score += 15;
      if (p.color === target.color) score += 10;
      return { ...p, aiScore: score };
    })
    .sort((a, b) => b.aiScore - a.aiScore)
    .slice(0, limit);
}
