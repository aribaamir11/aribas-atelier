import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import List from "../components/List";
import { useAlert } from "../context/AlertContext";
import { fetchProductByNameOrSlug, fetchRecommendations } from "../api/products";

const ADDON_ITEMS = [
  {
    id: "addon-magnets",
    name: "Rose Gold & Espresso Magnetic Clips (8pc)",
    price: 699,
    img: "/src/assets/images/catalog/accessories/c01-1.jpg",
    variants: ["Rose Gold & Cocoa", "Matte Neutral Mix"],
  },
  {
    id: "addon-berry-hijab",
    name: "Crimson Berry Breathable Jersey Hijab",
    price: 749,
    img: "/src/assets/images/catalog/everyday-hijabs/c06-1.jpg",
    variants: ["Crimson Berry", "Warm Cocoa", "Oatmeal Sand"],
  },
  {
    id: "addon-shimmer-hijab",
    name: "Rose Champagne Shimmer Silk Hijab",
    price: 1299,
    img: "/src/assets/images/catalog/formal-hijabs/c01-1.jpg",
    variants: ["Rose Champagne", "Champagne Ivory", "Dusty Mauve"],
  },
];

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function Product() {
  const location = useLocation();
  const navigate = useNavigate();
  const { showAlert } = useAlert();

  const params = new URLSearchParams(location.search);
  const queryName = params.get("name") || "";
  const queryPrice = params.get("price") || "";
  const queryImg = params.get("img") || "";
  const querySlug = params.get("slug") || "";
  const querySize = params.get("size") || "";

  const [details, setDetails] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loadedKey, setLoadedKey] = useState("");
  const [selectedSize, setSelectedSize] = useState(querySize || "54");
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [selectedAddons, setSelectedAddons] = useState({});
  const [addonVariants, setAddonVariants] = useState({
    "addon-magnets": "Rose Gold & Cocoa",
    "addon-berry-hijab": "Crimson Berry",
    "addon-shimmer-hijab": "Rose Champagne",
  });
  const [cart, setCart] = useState(() => readStorage("cart"));
  const [wishlist, setWishlist] = useState(() => readStorage("wishlist"));

  const currentKey = `${querySlug}|${queryName}`;
  const loadingRecs = loadedKey !== currentKey;

  useEffect(() => {
    window.scrollTo(0, 0);

    let active = true;
    fetchProductByNameOrSlug({ slug: querySlug, name: queryName }).then((data) => {
      if (!active) return;
      setDetails(data);
      setQuantity(1);
      setActiveImageIndex(0);
      if (querySize && !querySize.includes("180")) {
        setSelectedSize(querySize);
      } else if (data?.sizes?.length) {
        const cleanSizes = data.sizes.filter((s) => !String(s).includes("180"));
        setSelectedSize(cleanSizes[1] || cleanSizes[0] || "One Size");
      }
    });

    fetchRecommendations({
      slug: querySlug,
      name: queryName,
      limit: 4,
    }).then((recs) => {
      if (!active) return;
      setRecommendations(recs);
      setLoadedKey(currentKey);
    });

    return () => {
      active = false;
    };
  }, [queryName, querySlug, querySize, currentKey]);

  const gallery =
    details?.images?.length > 0
      ? details.images
      : [queryImg || "/src/assets/images/catalog/abayas/p08-1.jpg"];

  const rawSizes = (details?.sizes || ["52", "54", "56", "58"]).filter(
    (s) => !String(s).includes("180")
  );
  const productCategory = details?.category || "abaya";
  const hasMultipleSizes =
    ["abaya", "coord-set"].includes(productCategory) &&
    rawSizes.some((s) => !["one size", "standard"].includes(String(s).toLowerCase()));

  const product = {
    name: details?.name || queryName,
    price: details?.price || Number(queryPrice) || 0,
    originalPrice: details?.originalPrice || null,
    img: gallery[0],
    fabric: details?.fabric || "Premium Dubai Nida",
    color: details?.color || "Signature Shade",
    occasion: details?.occasion || "Daily & Formal",
    category: productCategory,
    sizes: rawSizes.length > 0 ? rawSizes : ["One Size"],
    description:
      details?.description ||
      "Tailored with fluid modest proportions and breathable fabric for comfortable all-day wear.",
    rating: details?.rating || 4.8,
    reviewsCount: details?.reviewsCount || 28,
    slug: details?.slug || querySlug,
  };

  const isOnSale =
    Boolean(product.originalPrice) &&
    Number(product.originalPrice) > Number(product.price);
  const savingsPct = isOnSale
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    window.dispatchEvent(new Event("wishlistUpdated"));
  }, [wishlist]);

  const increaseQty = () => setQuantity((prev) => prev + 1);
  const decreaseQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const toggleAddon = (id) => {
    setSelectedAddons((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const chosenAddonsList = ADDON_ITEMS.filter((a) => selectedAddons[a.id]).map((a) => ({
    ...a,
    discountedPrice: Math.round(a.price * 0.92),
    variant: addonVariants[a.id],
  }));

  const effectiveSize = hasMultipleSizes ? selectedSize : "One Size";

  const buildCartWithSelections = () => {
    const updatedCart = [...cart];
    const index = updatedCart.findIndex(
      (item) => item.name === product.name && item.size === effectiveSize
    );
    if (index !== -1) {
      updatedCart[index].quantity += quantity;
    } else {
      updatedCart.push({
        name: product.name,
        price: product.price,
        img: product.img,
        size: effectiveSize,
        quantity,
      });
    }

    chosenAddonsList.forEach((addon) => {
      const addonTitle = `${addon.name} (${addon.variant})`;
      const idx = updatedCart.findIndex((i) => i.name === addonTitle);
      if (idx !== -1) {
        updatedCart[idx].quantity += 1;
      } else {
        updatedCart.push({
          name: addonTitle,
          price: addon.discountedPrice,
          img: addon.img,
          size: "8% Off Add-on",
          quantity: 1,
        });
      }
    });
    return updatedCart;
  };

  const addToCart = () => {
    const updatedCart = buildCartWithSelections();
    setCart(updatedCart);
    showAlert(
      chosenAddonsList.length > 0
        ? `Added item and ${chosenAddonsList.length} add-on(s) to bag.`
        : "Added to your shopping bag.",
      "success"
    );
  };

  const toggleWishlist = () => {
    const exists = wishlist.find((item) => item.name === product.name);
    const updated = exists
      ? wishlist.filter((item) => item.name !== product.name)
      : [
          ...wishlist,
          {
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice,
            category: product.category,
            img: product.img,
            images: gallery,
            sizes: product.sizes,
            rating: product.rating,
            reviewsCount: product.reviewsCount,
            slug: product.slug,
          },
        ];
    setWishlist(updated);
  };

  const isWishlisted = wishlist.some((item) => item.name === product.name);

  const handleBuyNow = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      showAlert("Please sign in first to place an order.", "warning");
      navigate("/login");
      return;
    }
    if (chosenAddonsList.length > 0) {
      const updatedCart = buildCartWithSelections();
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      window.dispatchEvent(new Event("cartUpdated"));
      navigate("/checkout?mode=cart");
      return;
    }
    navigate(
      `/checkout?name=${encodeURIComponent(product.name)}&price=${
        product.price
      }&img=${encodeURIComponent(product.img)}&quantity=${quantity}&size=${encodeURIComponent(
        effectiveSize
      )}`
    );
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    showAlert("Product link copied to share.", "success");
  };

  const categoryRoutes = {
    abaya: { to: "/abaya", label: "Abayas" },
    "coord-set": { to: "/coord-sets", label: "Co-ord Sets" },
    "formal-hijab": { to: "/formal-hijab", label: "Formal Hijabs" },
    hijab: { to: "/hijab", label: "Everyday Hijabs" },
    chadar: { to: "/chadar", label: "Namaz Chadars" },
    accessory: { to: "/accessories", label: "Accessories" },
  };
  const catLink = categoryRoutes[product.category] || categoryRoutes.abaya;

  return (
    <>
      <Navbar />

      <div className="container my-4 my-lg-5">
        <div className="row g-4 g-lg-5 align-items-start">
          {/* LEFT (TIFFANY 2-COLUMN GALLERY GRID) */}
          <div className="col-lg-7">
            <div className="product-tiffany-grid">
              {gallery.map((imgUrl, idx) => (
                <div
                  key={`${imgUrl}-${idx}`}
                  className="product-tiffany-cell"
                  onClick={() => {
                    setActiveImageIndex(idx);
                    setZoomOpen(true);
                  }}
                  title="Click to inspect full detail"
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} ${idx === 0 ? "studio view" : "close-up detail"}`}
                  />
                  <span className="gallery-zoom-hint">
                    <i className="bi bi-zoom-in me-1"></i>
                    {idx === 0 ? "Studio View" : "Detail View"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT (TIFFANY STICKY ARCHITECTURAL DETAIL RAIL) */}
          <div className="col-lg-5">
            <div className="product-sticky-rail">
              <nav aria-label="breadcrumb" className="mb-3">
                <ol className="breadcrumb small mb-0" style={{ fontSize: "0.75rem" }}>
                  <li className="breadcrumb-item">
                    <Link to="/" className="text-muted-atelier text-decoration-none">
                      Home
                    </Link>
                  </li>
                  <li className="breadcrumb-item">
                    <Link to={catLink.to} className="text-muted-atelier text-decoration-none">
                      {catLink.label}
                    </Link>
                  </li>
                  <li className="breadcrumb-item active text-truncate" aria-current="page" style={{ maxWidth: "180px" }}>
                    {product.name}
                  </li>
                </ol>
              </nav>

              <Link
                to={catLink.to}
                className="d-inline-block small text-decoration-underline mb-2"
                style={{ color: "var(--ink)", letterSpacing: "0.06em" }}
              >
                {catLink.label} &bull; {product.fabric}
              </Link>

              <h1 className="atelier-section-title mb-1">{product.name}</h1>
              <p className="text-muted-atelier small mb-3">
                in {product.color} &bull; {product.occasion}
              </p>

              {/* Wishlist & Gift Share Actions (Tiffany Style) */}
              <div className="d-flex align-items-center gap-3 pb-3 mb-3 border-bottom">
                <button
                  type="button"
                  className="btn btn-sm p-0 border-0 d-inline-flex align-items-center gap-1"
                  style={{ color: "var(--ink)", fontSize: "0.8rem" }}
                  onClick={toggleWishlist}
                >
                  <i className={`bi ${isWishlisted ? "bi-heart-fill text-danger" : "bi-heart"}`}></i>
                  <span>{isWishlisted ? "Saved" : "Save"}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-sm p-0 border-0 d-inline-flex align-items-center gap-1"
                  style={{ color: "var(--ink)", fontSize: "0.8rem" }}
                  onClick={handleShare}
                >
                  <i className="bi bi-share"></i>
                  <span>Share</span>
                </button>
                <span className="ms-auto small text-muted-atelier">
                  <i className="bi bi-star-fill me-1"></i>
                  {product.rating} ({product.reviewsCount})
                </span>
              </div>

              {/* Price Display — Sale Price Prominently Styled in Red */}
              <div className="d-flex align-items-baseline gap-2 mb-4">
                <span
                  className={`fs-3 fw-medium ${isOnSale ? "atelier-sale-price" : ""}`}
                >
                  Rs. {Number(product.price).toLocaleString()}
                </span>
                {isOnSale && (
                  <>
                    <span className="text-muted-atelier text-decoration-line-through small">
                      Rs. {Number(product.originalPrice).toLocaleString()}
                    </span>
                    <span
                      className="small fw-semibold px-2 py-0"
                      style={{
                        backgroundColor: "var(--sale-red)",
                        color: "#ffffff",
                        fontSize: "0.68rem",
                        letterSpacing: "0.08em",
                      }}
                    >
                      -{savingsPct}%
                    </span>
                  </>
                )}
              </div>

              {/* SIZE SELECTOR — Shown only for Abayas & Co-ord Sets; Never shows 180 */}
              {hasMultipleSizes ? (
                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <label className="tiffany-kicker">
                      Select Size:{" "}
                      <strong style={{ color: "var(--ink)" }}>{selectedSize}</strong>
                    </label>
                    {product.category === "abaya" && (
                      <button
                        type="button"
                        className="btn btn-link btn-sm p-0 text-decoration-underline"
                        style={{ color: "var(--ink-soft)", fontSize: "0.76rem" }}
                        onClick={() => window.dispatchEvent(new Event("ariba:openSizeFinder"))}
                      >
                        Size &amp; Length Guide
                      </button>
                    )}
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    {product.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        className={`size-chip ${selectedSize === sz ? "active" : ""}`}
                        onClick={() => setSelectedSize(sz)}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mb-4 pb-2 border-bottom">
                  <span className="tiffany-kicker">Fit: </span>
                  <span className="small fw-medium">Tailored One Size (Universal Modest Drape)</span>
                </div>
              )}

              {/* QUANTITY & ACTION BUTTONS */}
              <div className="d-flex align-items-center gap-3 mb-3">
                <div
                  className="d-inline-flex align-items-center border px-2 py-2"
                  style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-hairline)" }}
                >
                  <button
                    type="button"
                    className="btn btn-sm border-0 px-2 py-0"
                    style={{ color: "var(--ink)" }}
                    onClick={decreaseQty}
                  >
                    -
                  </button>
                  <span className="mx-3 small fw-medium">{quantity}</span>
                  <button
                    type="button"
                    className="btn btn-sm border-0 px-2 py-0"
                    style={{ color: "var(--ink)" }}
                    onClick={increaseQty}
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn-atelier-primary flex-grow-1"
                  onClick={addToCart}
                >
                  Add to Bag
                </button>
              </div>

              <button
                type="button"
                className="btn btn-atelier-outline w-100 mb-4"
                onClick={handleBuyNow}
              >
                Buy Now
              </button>

              {/* DESCRIPTION & DETAILS */}
              <div className="mb-4">
                <h6 className="fw-semibold small text-uppercase mb-2" style={{ letterSpacing: "0.1em" }}>
                  Description &amp; Details
                </h6>
                <p className="text-muted-atelier small mb-0" style={{ lineHeight: 1.85 }}>
                  {product.description}
                </p>
              </div>

              {/* SELECT ADD-ONS (8% OFF) */}
              <div className="addons-box mb-3">
                <div className="mb-2">
                  <div className="small text-muted-atelier">Pair With Styling Add-Ons</div>
                  <div className="fw-medium small">Enjoy 8% off add-ons bundled with this order</div>
                </div>

                <div className="mt-2">
                  {ADDON_ITEMS.map((addon) => {
                    const isChecked = Boolean(selectedAddons[addon.id]);
                    const discounted = Math.round(addon.price * 0.92);
                    return (
                      <div
                        key={addon.id}
                        className={`addon-row ${isChecked ? "selected" : ""}`}
                      >
                        <input
                          type="checkbox"
                          className="form-check-input mt-0"
                          checked={isChecked}
                          onChange={() => toggleAddon(addon.id)}
                          aria-label={`Select ${addon.name}`}
                        />
                        <img src={addon.img} alt={addon.name} />
                        <div className="flex-grow-1">
                          <div className="fw-medium small">{addon.name}</div>
                          <div className="small mb-1">
                            <span className="fw-semibold atelier-sale-price">
                              Rs. {discounted}
                            </span>
                            <span className="text-muted-atelier text-decoration-line-through ms-2">
                              Rs. {addon.price}
                            </span>
                          </div>
                          <select
                            className="form-select form-select-sm atelier-input py-1"
                            style={{ maxWidth: "175px" }}
                            value={addonVariants[addon.id]}
                            onChange={(e) =>
                              setAddonVariants((prev) => ({
                                ...prev,
                                [addon.id]: e.target.value,
                              }))
                            }
                          >
                            {addon.variants.map((v) => (
                              <option key={v} value={v}>
                                {v}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DETAILS & CARE TABS */}
      <section className="container my-5 py-2">
        <div className="border-bottom d-flex flex-wrap gap-2 pb-3 mb-4">
          {[
            { id: "description", label: "Craft & Details" },
            { id: "fabric", label: "Fabric & Care" },
            ...(product.category === "abaya" ? [{ id: "sizing", label: "Abaya Length Chart" }] : []),
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`filter-pill ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "description" && (
          <div className="p-4 border" style={{ backgroundColor: "var(--bg-card)" }}>
            <h5 className="atelier-heading fw-normal mb-2">{product.name}</h5>
            <p className="text-muted-atelier mb-3">{product.description}</p>
            <ul className="text-muted-atelier small mb-0 d-flex flex-column gap-2">
              <li>Breathable, opaque {product.fabric}</li>
              <li>Clean stitched hems with relaxed modest drape</li>
              <li>Finished in Ariba&apos;s Atelier complimentary gift packaging</li>
            </ul>
          </div>
        )}

        {activeTab === "fabric" && (
          <div className="p-4 border" style={{ backgroundColor: "var(--bg-card)" }}>
            <h5 className="atelier-heading fw-normal mb-2">{product.fabric} Care</h5>
            <ul className="text-muted-atelier small mb-0 d-flex flex-column gap-2">
              <li>Hand wash cold or gentle delicate cycle</li>
              <li>Use mild detergent; avoid bleach</li>
              <li>Steam on low heat or hang-dry in shade</li>
            </ul>
          </div>
        )}

        {activeTab === "sizing" && (
          <div className="p-4 border" style={{ backgroundColor: "var(--bg-card)" }}>
            <h5 className="atelier-heading fw-normal mb-3">Abaya Length Reference</h5>
            <div className="table-responsive">
              <table className="table table-sm small mb-0">
                <thead>
                  <tr>
                    <th>Size</th>
                    <th>Recommended Height</th>
                    <th>Fit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>52&quot;</td><td>5&apos;0&quot; – 5&apos;2&quot;</td><td>Relaxed Modest</td></tr>
                  <tr><td>54&quot;</td><td>5&apos;3&quot; – 5&apos;5&quot;</td><td>Relaxed Modest</td></tr>
                  <tr><td>56&quot;</td><td>5&apos;6&quot; – 5&apos;8&quot;</td><td>Relaxed Modest</td></tr>
                  <tr><td>58&quot;</td><td>5&apos;9&quot;+</td><td>Relaxed Modest</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* YOU MAY ALSO LIKE */}
      <section className="you-may-like-section py-5 my-4">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="atelier-section-title">You May Also Like</h2>
            <p className="text-muted-atelier small mx-auto" style={{ maxWidth: "460px" }}>
              Pieces curated to pair naturally with this style.
            </p>
          </div>

          {loadingRecs ? (
            <div className="text-center py-4">
              <div className="spinner-border" role="status"></div>
            </div>
          ) : (
            <List products={recommendations} />
          )}
        </div>
      </section>

      {/* CLICK-TO-ZOOM LIGHTBOX WITH ANGLE NAVIGATION */}
      {zoomOpen && (
        <div
          className="lightbox-backdrop"
          onClick={() => setZoomOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="btn btn-light rounded-circle position-absolute top-0 end-0 m-4"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom"
          >
            <i className="bi bi-x-lg"></i>
          </button>

          {gallery.length > 1 && (
            <button
              type="button"
              className="btn btn-light rounded-circle position-absolute start-0 m-4"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
              }}
              aria-label="Previous view"
            >
              <i className="bi bi-chevron-left"></i>
            </button>
          )}

          <img
            src={gallery[activeImageIndex] || product.img}
            alt={product.name}
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />

          {gallery.length > 1 && (
            <button
              type="button"
              className="btn btn-light rounded-circle position-absolute end-0 m-4"
              style={{ top: "50%", transform: "translateY(-50%)" }}
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageIndex((prev) => (prev + 1) % gallery.length);
              }}
              aria-label="Next view"
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          )}
        </div>
      )}

      <Footer />
    </>
  );
}

export default Product;
