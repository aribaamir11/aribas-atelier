import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import catalogData from "../products.json";

function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem("wishlist")) || [];
  } catch {
    return [];
  }
}

function normalizeQuickSizes(product) {
  if (
    product.category &&
    !["abaya", "coord-set"].includes(product.category)
  ) {
    return [];
  }
  return (product.sizes || [])
    .filter((sz) => {
      const clean = String(sz).trim().toLowerCase();
      return (
        clean &&
        !clean.includes("180") &&
        clean !== "one size" &&
        clean !== "standard" &&
        clean !== "free size"
      );
    })
    .slice(0, 4);
}

function Card({ product }) {
  const navigate = useNavigate();
  const [wishlisted, setWishlisted] = useState(() =>
    getWishlist().some((item) => item.name === product.name)
  );

  useEffect(() => {
    const syncWish = () => {
      setWishlisted(getWishlist().some((item) => item.name === product.name));
    };
    window.addEventListener("wishlistUpdated", syncWish);
    return () => window.removeEventListener("wishlistUpdated", syncWish);
  }, [product.name]);

  // Fallback lookup so even cached wishlist/legacy items always have their 2-angle studio pair
  const catalogMatch =
    !product.images?.[1]
      ? catalogData.find(
          (p) =>
            (product.slug && p.slug === product.slug) ||
            p.name.toLowerCase() === String(product.name || "").toLowerCase()
        )
      : null;

  const images =
    product.images?.length >= 2
      ? product.images
      : catalogMatch?.images?.length >= 2
      ? catalogMatch.images
      : [product.img || catalogMatch?.img, catalogMatch?.images?.[1]].filter(Boolean);

  const primaryImg = images[0] || product.img;
  const secondaryImg = images[1] || primaryImg;

  const isOnSale =
    Boolean(product.originalPrice) &&
    Number(product.originalPrice) > Number(product.price);

  const quickSizes = normalizeQuickSizes(product);

  const goToProduct = (sizeOverride = "") => {
    const sizeParam = sizeOverride ? `&size=${encodeURIComponent(sizeOverride)}` : "";
    navigate(
      `/product?name=${encodeURIComponent(product.name)}&price=${encodeURIComponent(
        product.price
      )}&img=${encodeURIComponent(primaryImg)}&slug=${encodeURIComponent(
        product.slug || catalogMatch?.slug || ""
      )}${sizeParam}`
    );
  };

  const toggleWishlist = (e) => {
    e.stopPropagation();
    const current = getWishlist();
    const exists = current.some((item) => item.name === product.name);
    const updated = exists
      ? current.filter((item) => item.name !== product.name)
      : [
          ...current,
          {
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice,
            category: product.category || catalogMatch?.category,
            img: primaryImg,
            images,
            sizes: product.sizes,
            rating: product.rating,
            reviewsCount: product.reviewsCount,
            slug: product.slug || catalogMatch?.slug || "",
          },
        ];
    localStorage.setItem("wishlist", JSON.stringify(updated));
    setWishlisted(!exists);
    window.dispatchEvent(new Event("wishlistUpdated"));
  };

  return (
    <div className="atelier-product-card" onClick={() => goToProduct()}>
      <div className="atelier-card-media">
        <img
          src={primaryImg}
          alt={product.name}
          loading="lazy"
          className="atelier-card-img-primary"
        />
        {secondaryImg && secondaryImg !== primaryImg && (
          <img
            src={secondaryImg}
            alt={`${product.name} detail view`}
            loading="lazy"
            className="atelier-card-img-secondary"
          />
        )}

        {isOnSale && <span className="atelier-sale-badge">Sale</span>}

        <button
          type="button"
          className="atelier-card-wish"
          onClick={toggleWishlist}
          aria-label="Toggle wishlist"
        >
          <i
            className={`bi ${
              wishlisted ? "bi-heart-fill text-danger" : "bi-heart"
            }`}
          ></i>
        </button>

        <div className="atelier-select-options-btn">Select Options</div>
      </div>

      <div className="atelier-card-body">
        <h3 className="atelier-card-title">{product.name}</h3>

        <div className="mt-auto">
          <span
            className={`atelier-card-price ${isOnSale ? "atelier-sale-price" : ""}`}
          >
            Rs. {Number(product.price).toLocaleString()}
          </span>
          {isOnSale && (
            <span className="atelier-card-old-price">
              Rs. {Number(product.originalPrice).toLocaleString()}
            </span>
          )}
        </div>

        {quickSizes.length > 0 && (
          <div className="card-size-pills pt-2">
            {quickSizes.map((sz) => (
              <button
                key={sz}
                type="button"
                className="card-size-pill"
                onClick={(e) => {
                  e.stopPropagation();
                  goToProduct(sz);
                }}
              >
                {sz.length > 6 ? sz.split(" ")[0] : sz}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Card;
