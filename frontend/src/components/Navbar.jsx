import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import products from "../products.json";
import AnnouncementBar from "./AnnouncementBar";
import BrandLogo from "./BrandLogo";

const MEGA_MENU_ITEMS = [
  {
    label: "Abayas",
    to: "/abaya",
    styles: [
      { label: "All Abayas", to: "/abaya" },
      { label: "Everyday", to: "/abaya?sub=Everyday" },
      { label: "Embroidered", to: "/abaya?sub=Embroidered" },
      { label: "Open & Kimono", to: "/abaya?sub=Open%20%26%20Kimono" },
      { label: "Nidha", to: "/abaya?sub=Nidha" },
      { label: "Formal & Festive", to: "/abaya?sub=Formal%20%26%20Festive" },
    ],
    curated: [
      { label: "Best Sellers", to: "/abaya?sub=Best%20Seller" },
      { label: "Special Price", to: "/abaya?sub=Special%20Price" },
    ],
    featured: [
      {
        title: "Blush Rose Beaded Abaya",
        img: "/src/assets/images/catalog/abayas/p03-1.jpg",
        to: "/product?slug=blush-silk-beaded-open-abaya",
      },
      {
        title: "Obsidian Scallop-Trim Abaya",
        img: "/src/assets/images/catalog/abayas/p08-1.jpg",
        to: "/product?slug=obsidian-scallop-flared-abaya",
      },
    ],
  },
  {
    label: "Co-ord Sets",
    to: "/coord-sets",
    styles: [
      { label: "All Co-ord Sets", to: "/coord-sets" },
      { label: "Modest Two-Piece", to: "/coord-sets?sub=Modest%20Two-Piece" },
      { label: "Skirt Co-ords", to: "/coord-sets?sub=Skirt%20Co-ords" },
      { label: "Casual Lounge", to: "/coord-sets?sub=Casual%20Lounge" },
    ],
    curated: [
      { label: "Best Sellers", to: "/coord-sets?sub=Best%20Seller" },
      { label: "Special Price", to: "/coord-sets?sub=Special%20Price" },
    ],
    featured: [
      {
        title: "Chestnut Double-Tie Co-ord",
        img: "/src/assets/images/catalog/coord-sets/c04-1.jpg",
        to: "/product?slug=chestnut-double-tie-coord",
      },
      {
        title: "Bordeaux Pleated Skirt Set",
        img: "/src/assets/images/catalog/coord-sets/c06-1.jpg",
        to: "/product?slug=bordeaux-pleated-skirt-coord",
      },
    ],
  },
  {
    label: "Hijabs",
    to: "/hijab",
    styles: [
      { label: "Formal Hijabs", to: "/formal-hijab" },
      { label: "Everyday Hijabs", to: "/hijab" },
      { label: "Shimmer Silk", to: "/formal-hijab?sub=Shimmer%20Silk" },
      { label: "Hand-Embroidered", to: "/formal-hijab?sub=Hand-Embroidered" },
      { label: "Chiffon", to: "/hijab?sub=Chiffon" },
      { label: "Jersey", to: "/hijab?sub=Jersey" },
    ],
    curated: [
      { label: "Liquid Satin", to: "/formal-hijab?sub=Liquid%20Satin" },
      { label: "Best Sellers", to: "/hijab?sub=Best%20Seller" },
    ],
    featured: [
      {
        title: "Cocoa Scallop-Embroidered",
        img: "/src/assets/images/catalog/formal-hijabs/c09-1.jpg",
        to: "/product?slug=cocoa-blossom-border-hijab",
      },
      {
        title: "Dusty Rose Everyday Chiffon",
        img: "/src/assets/images/catalog/everyday-hijabs/c03-1.jpg",
        to: "/product?slug=dusty-rose-soft-georgette-hijab",
      },
    ],
  },
  {
    label: "Namaz Chadars",
    to: "/chadar",
    styles: [
      { label: "All Chadars", to: "/chadar" },
      { label: "Floral Prayer Sets", to: "/chadar?sub=Floral%20Prayer%20Sets" },
      { label: "Solid & Classic", to: "/chadar?sub=Solid%20%26%20Classic" },
      { label: "Ruffled Sets", to: "/chadar?sub=Ruffled%20Sets" },
    ],
    curated: [
      { label: "Best Sellers", to: "/chadar?sub=Best%20Seller" },
      { label: "Special Price", to: "/chadar?sub=Special%20Price" },
    ],
    featured: [
      {
        title: "Warm Sand Flowing Chadar",
        img: "/src/assets/images/catalog/chadars/c03-1.jpg",
        to: "/product?slug=warm-sand-flowing-namaz-chadar",
      },
      {
        title: "Sage Ditsy Floral Chadar",
        img: "/src/assets/images/catalog/chadars/c07-1.jpg",
        to: "/product?slug=sage-ditsy-floral-ruffled-chadar",
      },
    ],
  },
  {
    label: "Accessories",
    to: "/accessories",
    styles: [
      { label: "All Accessories", to: "/accessories" },
      { label: "Pins & Magnets", to: "/accessories?sub=Pins%20%26%20Magnets" },
      { label: "Saudi Niqab Sets", to: "/accessories?sub=Saudi%20Niqab%20Sets" },
    ],
    curated: [
      { label: "Magnetic Clips", to: "/product?slug=rose-gold-espresso-magnetic-clasps" },
      { label: "Gift Ideas", to: "/accessories?sub=Special%20Price" },
    ],
    featured: [
      {
        title: "Rose Gold Magnetic Clips",
        img: "/src/assets/images/catalog/accessories/c01-1.jpg",
        to: "/product?slug=rose-gold-espresso-magnetic-clasps",
      },
      {
        title: "Matte Neutral Pin Palette",
        img: "/src/assets/images/catalog/accessories/c04-1.jpg",
        to: "/product?slug=matte-pastel-magnetic-pin-palette",
      },
    ],
  },
];

const POPULAR_SEARCHES = [
  { label: "Abaya", query: "Abaya" },
  { label: "Co-ord Set", query: "Co-ord" },
  { label: "Shimmer Silk", query: "Shimmer" },
  { label: "Magnetic Clips", query: "Magnetic" },
  { label: "Chadar", query: "Chadar" },
];

function readStorageArray(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function readUser() {
  try {
    return JSON.parse(localStorage.getItem("user")) || null;
  } catch {
    return null;
  }
}

function Navbar() {
  const navigate = useNavigate();

  const [theme, setTheme] = useState(
    () => localStorage.getItem("ariba_theme") || "light"
  );
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [cart, setCart] = useState(() => readStorageArray("cart"));
  const [wishlistCount, setWishlistCount] = useState(
    () => readStorageArray("wishlist").length
  );
  const [user, setUser] = useState(() => readUser());

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ariba_theme", theme);
  }, [theme]);

  useEffect(() => {
    const syncCart = () => setCart(readStorageArray("cart"));
    const syncWishlist = () =>
      setWishlistCount(readStorageArray("wishlist").length);
    const syncUser = () => setUser(readUser());

    window.addEventListener("cartUpdated", syncCart);
    window.addEventListener("wishlistUpdated", syncWishlist);
    window.addEventListener("storage", syncCart);
    window.addEventListener("storage", syncWishlist);
    window.addEventListener("storage", syncUser);

    return () => {
      window.removeEventListener("cartUpdated", syncCart);
      window.removeEventListener("wishlistUpdated", syncWishlist);
      window.removeEventListener("storage", syncCart);
      window.removeEventListener("storage", syncWishlist);
      window.removeEventListener("storage", syncUser);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const updateCartStorage = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const removeItem = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    updateCartStorage(updatedCart);
  };

  const changeQty = (index, delta) => {
    const updatedCart = [...cart];
    const nextQty = (updatedCart[index].quantity || 1) + delta;
    if (nextQty <= 0) updatedCart.splice(index, 1);
    else updatedCart[index] = { ...updatedCart[index], quantity: nextQty };
    updateCartStorage(updatedCart);
  };

  const cartTotalCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + Number(item.price || 0) * (item.quantity || 1),
    0
  );

  const runSearch = (query) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }
    const q = query.toLowerCase();
    const filtered = products.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        (item.fabric && item.fabric.toLowerCase().includes(q)) ||
        (item.color && item.color.toLowerCase().includes(q)) ||
        (item.category && item.category.toLowerCase().includes(q)) ||
        (item.subCategory && item.subCategory.toLowerCase().includes(q))
    );
    setSuggestions(filtered.slice(0, 8));
  };

  const selectProduct = (item) => {
    setSearchQuery("");
    setSuggestions([]);
    setShowSearch(false);
    navigate(
      `/product?name=${encodeURIComponent(item.name)}&price=${item.price}&img=${encodeURIComponent(
        item.img
      )}&slug=${encodeURIComponent(item.slug || "")}`
    );
  };

  const closeMobileMenu = () => {
    const closeBtn = document.querySelector("#offcanvasMenu .btn-close");
    if (closeBtn) closeBtn.click();
  };

  const closeCartSidebar = () => {
    const closeBtn = document.querySelector("#cartSidebar .btn-close");
    if (closeBtn) closeBtn.click();
  };

  const handleCartCheckout = () => {
    if (cart.length === 0) return;
    closeCartSidebar();
    navigate("/checkout?mode=cart");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <>
      <AnnouncementBar />

      <header className="atelier-header position-sticky top-0">
        {/* TOP UTILITY & CENTERED WORDMARK ROW (TIFFANY CONCIERGE STYLE) */}
        <div className="container-fluid px-3 px-lg-5">
          <div className="row align-items-center header-top-row g-0">
            {/* Left Utilities: Menu (Mob), Search, Store Pin, Concierge Bell + Client Care */}
            <div className="col-4 d-flex align-items-center gap-2 gap-md-3">
              <button
                type="button"
                className="nav-icon-btn d-lg-none"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasMenu"
                aria-label="Open menu"
              >
                <i className="bi bi-list fs-4"></i>
              </button>

              <button
                type="button"
                className="nav-icon-btn"
                onClick={() => setShowSearch(true)}
                aria-label="Search"
              >
                <i className="bi bi-search"></i>
              </button>

              <Link
                to="/about"
                className="nav-icon-btn d-none d-sm-inline-flex"
                aria-label="Boutique Story"
                title="Our Atelier"
              >
                <i className="bi bi-geo-alt"></i>
              </Link>

              <Link
                to="/contact"
                className="nav-icon-btn d-none d-md-inline-flex align-items-center gap-1 text-decoration-none"
                style={{ fontSize: "0.75rem", letterSpacing: "0.05em" }}
              >
                <i className="bi bi-bell"></i>
                <span className="d-none d-xl-inline">Client Care</span>
              </Link>
            </div>

            {/* Center: Iconic Wide-Tracked Brand Wordmark */}
            <div className="col-4 text-center">
              <Link className="text-decoration-none d-inline-block" to="/">
                <BrandLogo />
              </Link>
            </div>

            {/* Right Utilities: Book Appointment, Theme Toggle, Account, Wishlist, Bag */}
            <div className="col-4 d-flex align-items-center justify-content-end gap-2 gap-md-3">
              <Link
                to="/contact?intent=appointment"
                className="nav-icon-btn d-none d-xl-inline-flex align-items-center gap-1 text-decoration-none"
                style={{ fontSize: "0.74rem", letterSpacing: "0.04em" }}
              >
                <i className="bi bi-calendar2"></i>
                <span>Book an Appointment</span>
              </Link>

              <button
                type="button"
                className="nav-icon-btn"
                onClick={toggleTheme}
                aria-label="Toggle color mode"
                title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              >
                <i className={`bi ${theme === "light" ? "bi-moon" : "bi-sun"}`}></i>
              </button>

              {user ? (
                <div className="dropdown">
                  <button
                    className="nav-icon-btn dropdown-toggle d-flex align-items-center"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <i className="bi bi-person-check"></i>
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end shadow-sm border">
                    <li className="px-3 py-1 small fw-semibold">{user.name}</li>
                    <li className="px-3 pb-1 small text-muted">{user.email}</li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button
                        type="button"
                        className="dropdown-item text-danger small"
                        onClick={handleLogout}
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              ) : (
                <Link to="/login" className="nav-icon-btn" aria-label="Account">
                  <i className="bi bi-person"></i>
                </Link>
              )}

              <Link to="/wishlist" className="nav-icon-btn" aria-label="Wishlist">
                <i className="bi bi-heart"></i>
                {wishlistCount > 0 && <span className="nav-badge">{wishlistCount}</span>}
              </Link>

              <button
                type="button"
                className="nav-icon-btn"
                data-bs-toggle="offcanvas"
                data-bs-target="#cartSidebar"
                aria-label="Shopping Bag"
              >
                <i className="bi bi-bag"></i>
                {cartTotalCount > 0 && <span className="nav-badge">{cartTotalCount}</span>}
              </button>
            </div>
          </div>
        </div>

        {/* SECOND ROW (DESKTOP): Centered Nav Links with Full-Width Tiffany Mega-Menu */}
        <div className="header-nav-row d-none d-lg-block position-relative">
          <div className="container d-flex justify-content-center align-items-center gap-4">
            {MEGA_MENU_ITEMS.map((item) => (
              <div className="nav-dropdown-item" key={item.label}>
                <NavLink className="atelier-nav-link" to={item.to}>
                  <span>{item.label}</span>
                </NavLink>

                <div className="mega-menu-panel">
                  <div className="container">
                    <div className="row g-4">
                      <div className="col-md-3">
                        <p className="tiffany-kicker mb-2">Shop by Style</p>
                        {item.styles.map((sub) => (
                          <Link key={sub.label} to={sub.to} className="mega-menu-link">
                            {sub.label}
                          </Link>
                        ))}
                      </div>

                      <div className="col-md-3">
                        <p className="tiffany-kicker mb-2">Curated Edits</p>
                        {item.curated.map((cur) => (
                          <Link key={cur.label} to={cur.to} className="mega-menu-link">
                            {cur.label}
                          </Link>
                        ))}
                      </div>

                      <div className="col-md-6">
                        <p className="tiffany-kicker mb-2">Featured in {item.label}</p>
                        <div className="row g-3">
                          {item.featured.map((feat) => (
                            <div className="col-6" key={feat.title}>
                              <Link to={feat.to} className="mega-thumb-card">
                                <img src={feat.img} alt={feat.title} />
                                <div className="small mt-2">{feat.title}</div>
                              </Link>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              className="atelier-nav-link"
              onClick={() => window.dispatchEvent(new Event("ariba:openSizeFinder"))}
            >
              Size &amp; Length Finder
            </button>

            <NavLink className="atelier-nav-link" to="/about">
              Our Story
            </NavLink>
          </div>
        </div>

        {/* FULL-WIDTH SEARCH OVERLAY */}
        {showSearch && (
          <div className="search-overlay-panel">
            <div className="container-fluid px-3 px-lg-5">
              <div className="d-flex align-items-center justify-content-between gap-3">
                <div className="d-none d-md-block">
                  <BrandLogo compact />
                </div>

                <div className="search-pill-box mx-auto">
                  <input
                    type="text"
                    autoFocus
                    className="search-pill-input"
                    placeholder="Search Ariba's Atelier..."
                    value={searchQuery}
                    onChange={(e) => runSearch(e.target.value)}
                  />
                  <i className="bi bi-search search-pill-icon"></i>
                </div>

                <button
                  type="button"
                  className="search-close-btn"
                  onClick={() => {
                    setShowSearch(false);
                    setSearchQuery("");
                    setSuggestions([]);
                  }}
                  aria-label="Close search"
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              </div>

              <div className="d-flex flex-wrap align-items-center justify-content-center gap-3 mt-3">
                <span className="small text-muted-atelier">Popular Searches:</span>
                {POPULAR_SEARCHES.map((ps) => (
                  <button
                    key={ps.label}
                    type="button"
                    className="popular-search-link"
                    onClick={() => runSearch(ps.query)}
                  >
                    {ps.label}
                  </button>
                ))}
              </div>

              {searchQuery.trim() !== "" && (
                <div className="container mt-3" style={{ maxWidth: "680px" }}>
                  {suggestions.length > 0 ? (
                    <div
                      className="border shadow-sm overflow-auto"
                      style={{ maxHeight: "340px", backgroundColor: "var(--bg-card)" }}
                    >
                      {suggestions.map((item) => (
                        <div
                          key={item.slug || item.id || item.name}
                          className="d-flex align-items-center gap-3 p-2 px-3 border-bottom"
                          style={{ cursor: "pointer" }}
                          onClick={() => selectProduct(item)}
                        >
                          <img
                            src={item.img}
                            alt={item.name}
                            style={{
                              width: "44px",
                              height: "56px",
                              objectFit: "cover",
                            }}
                          />
                          <div className="flex-grow-1 text-start">
                            <div className="small fw-medium">{item.name}</div>
                            <small className="text-muted-atelier">
                              {item.fabric || item.category} &bull;{" "}
                              <span
                                className={
                                  item.originalPrice && item.originalPrice > item.price
                                    ? "atelier-sale-price"
                                    : ""
                                }
                              >
                                Rs. {Number(item.price).toLocaleString()}
                              </span>
                            </small>
                          </div>
                          <span className="small">View &rarr;</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-danger small mb-0">
                      No pieces found for &ldquo;{searchQuery}&rdquo;
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* MOBILE OFFCANVAS MENU */}
      <div className="offcanvas offcanvas-start atelier-offcanvas" id="offcanvasMenu">
        <div className="offcanvas-header border-bottom">
          <BrandLogo compact />
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>

        <div className="offcanvas-body d-flex flex-column justify-content-between">
          <div>
            <Link
              to="/"
              className="d-block py-2 border-bottom fw-medium text-decoration-none"
              style={{ color: "var(--ink)" }}
              onClick={closeMobileMenu}
            >
              Home
            </Link>

            <div className="accordion accordion-flush" id="mobileNavAccordion">
              {MEGA_MENU_ITEMS.map((item, idx) => (
                <div className="accordion-item bg-transparent border-bottom" key={item.label}>
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed bg-transparent px-0 py-2 fw-medium shadow-none"
                      style={{ color: "var(--ink)" }}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#mob-cat-${idx}`}
                    >
                      {item.label}
                    </button>
                  </h2>
                  <div
                    id={`mob-cat-${idx}`}
                    className="accordion-collapse collapse"
                    data-bs-parent="#mobileNavAccordion"
                  >
                    <div className="accordion-body pt-0 pb-2 ps-3 d-flex flex-column gap-2">
                      {item.styles.map((sub) => (
                        <Link
                          key={sub.label}
                          to={sub.to}
                          className="small text-muted-atelier text-decoration-none"
                          onClick={closeMobileMenu}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="btn btn-link w-100 text-start px-0 py-2 border-bottom fw-medium text-decoration-none"
              style={{ color: "var(--ink)" }}
              onClick={() => {
                closeMobileMenu();
                window.dispatchEvent(new Event("ariba:openSizeFinder"));
              }}
            >
              Abaya Size &amp; Length Finder
            </button>

            <Link
              to="/about"
              className="d-block py-2 border-bottom fw-medium text-decoration-none"
              style={{ color: "var(--ink)" }}
              onClick={closeMobileMenu}
            >
              Our Story
            </Link>

            <Link
              to="/contact"
              className="d-block py-2 border-bottom fw-medium text-decoration-none"
              style={{ color: "var(--ink)" }}
              onClick={closeMobileMenu}
            >
              Client Care
            </Link>
          </div>

          <div className="p-3 mt-4 border" style={{ backgroundColor: "var(--bg-beige)" }}>
            <p className="small mb-2">
              Open a welcome envelope for 15% off with code <strong>ARIBA15</strong>
            </p>
            <button
              type="button"
              className="btn btn-sm btn-atelier-primary w-100"
              onClick={() => {
                closeMobileMenu();
                window.dispatchEvent(new Event("ariba:openWelcome"));
              }}
            >
              Pick a Gift
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT CART SIDEBAR */}
      <div className="offcanvas offcanvas-end atelier-offcanvas" id="cartSidebar">
        <div className="offcanvas-header border-bottom">
          <div>
            <h5 className="atelier-heading fw-normal m-0">Shopping Bag</h5>
            <small className="text-muted-atelier">
              {cartTotalCount} {cartTotalCount === 1 ? "item" : "items"}
            </small>
          </div>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>

        <div className="offcanvas-body d-flex flex-column justify-content-between">
          {cart.length === 0 ? (
            <div className="text-center my-auto py-5">
              <i className="bi bi-bag fs-1 d-block mb-3"></i>
              <p className="text-muted-atelier mb-3">Your shopping bag is currently empty.</p>
              <button
                type="button"
                className="btn btn-atelier-primary"
                data-bs-dismiss="offcanvas"
                onClick={() => navigate("/abaya")}
              >
                Explore Abayas
              </button>
            </div>
          ) : (
            <>
              <ul className="list-group list-group-flush">
                {cart.map((item, index) => (
                  <li
                    key={`${item.name}-${index}`}
                    className="list-group-item bg-transparent px-0 py-3 d-flex justify-content-between align-items-center"
                    style={{ color: "var(--ink)" }}
                  >
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src={item.img}
                        alt={item.name}
                        style={{
                          width: "56px",
                          height: "72px",
                          objectFit: "cover",
                        }}
                      />
                      <div>
                        <div className="fw-medium small">{item.name}</div>
                        <small className="text-muted-atelier d-block">
                          Rs. {Number(item.price || 0).toLocaleString()}
                          {item.size && !String(item.size).includes("180") ? ` · ${item.size}` : ""}
                        </small>
                        <div className="d-inline-flex align-items-center gap-2 mt-1">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-secondary py-0 px-2 rounded-0"
                            onClick={() => changeQty(index, -1)}
                          >
                            -
                          </button>
                          <span className="small fw-medium">{item.quantity || 1}</span>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-secondary py-0 px-2 rounded-0"
                            onClick={() => changeQty(index, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="btn btn-sm text-danger border-0"
                      onClick={() => removeItem(index)}
                      aria-label="Remove item"
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </li>
                ))}
              </ul>

              <div className="border-top pt-3 mt-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="text-muted-atelier small">Subtotal</span>
                  <span className="fw-semibold fs-5">Rs. {cartSubtotal.toLocaleString()}</span>
                </div>
                <p className="small text-muted-atelier mb-3">
                  Complimentary gift packaging included &bull; Code <strong>ARIBA15</strong>
                </p>
                <button
                  type="button"
                  className="btn btn-atelier-primary w-100"
                  onClick={handleCartCheckout}
                >
                  Proceed to Checkout ({cartTotalCount})
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default Navbar;
