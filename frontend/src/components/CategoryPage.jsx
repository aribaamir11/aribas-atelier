import React, { useState, useEffect, useMemo, useRef } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import List from "./List";
import { fetchProducts } from "../api/products";

const ITEMS_PER_PAGE = 10;

function CategoryPage({ category, eyebrow = "ARIBA'S ATELIER", title, subtitle }) {
  const location = useLocation();
  const gridTopRef = useRef(null);
  const subParam = new URLSearchParams(location.search).get("sub") || "all";

  const [products, setProducts] = useState([]);
  const [loadedKey, setLoadedKey] = useState("");
  const [selectedSub, setSelectedSub] = useState(subParam);
  const [selectedFabric, setSelectedFabric] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const currentFetchKey = `${category}|${subParam}`;
  const loading = loadedKey !== currentFetchKey;

  useEffect(() => {
    window.scrollTo(0, 0);
    let active = true;
    fetchProducts({ category }).then((data) => {
      if (active) {
        setProducts(data);
        setSelectedSub(subParam);
        setSelectedFabric("all");
        setCurrentPage(1);
        setLoadedKey(currentFetchKey);
      }
    });
    return () => {
      active = false;
    };
  }, [category, subParam, currentFetchKey]);

  const subCategories = useMemo(
    () => [
      "all",
      ...new Set(products.map((p) => p.subCategory).filter(Boolean)),
    ],
    [products]
  );

  const fabrics = useMemo(
    () => ["all", ...new Set(products.map((p) => p.fabric).filter(Boolean))],
    [products]
  );

  const filteredProducts = useMemo(() => {
    let list = [...products];
    if (selectedSub !== "all") {
      if (selectedSub === "Best Seller") {
        list = list.filter((p) => p.isBestSeller);
      } else if (selectedSub === "Special Price") {
        list = list.filter((p) => p.originalPrice && p.originalPrice > p.price);
      } else {
        list = list.filter(
          (p) =>
            p.subCategory &&
            p.subCategory.toLowerCase() === selectedSub.toLowerCase()
        );
      }
    }
    if (selectedFabric !== "all") {
      list = list.filter((p) => p.fabric === selectedFabric);
    }
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.color && p.color.toLowerCase().includes(q)) ||
          (p.fabric && p.fabric.toLowerCase().includes(q))
      );
    }
    if (sortBy === "price_asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price_desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      list.sort((a, b) => (b.rating || 4.5) - (a.rating || 4.5));
    }
    return list;
  }, [products, selectedSub, selectedFabric, searchTerm, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  const goToPage = (pageNum) => {
    const next = Math.max(1, Math.min(totalPages, pageNum));
    setCurrentPage(next);
    if (gridTopRef.current) {
      gridTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <Navbar />

      <section className="category-hero text-center">
        <div className="container">
          <p className="tiffany-kicker mb-2">{eyebrow}</p>
          <h1 className="atelier-section-title">
            {selectedSub !== "all" ? `${title} — ${selectedSub}` : title}
          </h1>
          <p className="text-muted-atelier mx-auto mb-0" style={{ maxWidth: "560px" }}>
            {subtitle}
          </p>
        </div>
      </section>

      {products.length > 0 && (
        <section className="container my-4" ref={gridTopRef}>
          <div className="row g-3 align-items-center justify-content-between pb-3 border-bottom">
            <div className="col-lg-6 d-flex flex-wrap gap-2">
              {subCategories.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  className={`filter-pill ${selectedSub === sub ? "active" : ""}`}
                  onClick={() => {
                    setSelectedSub(sub);
                    setCurrentPage(1);
                  }}
                >
                  {sub === "all" ? "All" : sub}
                </button>
              ))}
            </div>

            <div className="col-lg-6 d-flex flex-wrap gap-2 justify-content-lg-end">
              <input
                type="text"
                className="form-control atelier-input"
                style={{ maxWidth: "180px", padding: "0.42rem 0.85rem" }}
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
              />

              <select
                className="form-select atelier-input"
                style={{ maxWidth: "175px", padding: "0.42rem 0.85rem" }}
                value={selectedFabric}
                onChange={(e) => {
                  setSelectedFabric(e.target.value);
                  setCurrentPage(1);
                }}
              >
                {fabrics.map((fab) => (
                  <option key={fab} value={fab}>
                    {fab === "all" ? "All Fabrics" : fab}
                  </option>
                ))}
              </select>

              <select
                className="form-select atelier-input"
                style={{ maxWidth: "170px", padding: "0.42rem 0.85rem" }}
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="featured">Sort: Featured</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          <div className="d-flex flex-wrap justify-content-between align-items-center mt-3 mb-2 gap-2">
            <small className="text-muted-atelier">
              {filteredProducts.length > 0
                ? `Showing ${startIdx + 1}–${Math.min(
                    startIdx + ITEMS_PER_PAGE,
                    filteredProducts.length
                  )} of ${filteredProducts.length} ${
                    filteredProducts.length === 1 ? "design" : "designs"
                  }`
                : "0 designs"}
              {totalPages > 1 && ` · Page ${safePage} of ${totalPages}`}
            </small>
            {(selectedSub !== "all" || selectedFabric !== "all" || searchTerm) && (
              <button
                type="button"
                className="btn btn-sm btn-link text-decoration-none"
                style={{ color: "var(--ink)" }}
                onClick={() => {
                  setSelectedSub("all");
                  setSelectedFabric("all");
                  setSearchTerm("");
                  setCurrentPage(1);
                }}
              >
                Reset Filters
              </button>
            )}
          </div>
        </section>
      )}

      <section className="py-3 pb-5">
        {loading ? (
          <div className="container text-center py-5">
            <div className="spinner-border" role="status"></div>
          </div>
        ) : paginatedProducts.length > 0 ? (
          <>
            <List products={paginatedProducts} columns={5} />

            {totalPages > 1 && (
              <nav className="atelier-pagination" aria-label="Collection pagination">
                <button
                  type="button"
                  className="atelier-page-btn"
                  disabled={safePage <= 1}
                  onClick={() => goToPage(safePage - 1)}
                >
                  &larr; Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    className={`atelier-page-btn ${safePage === page ? "active" : ""}`}
                    onClick={() => goToPage(page)}
                  >
                    {page}
                  </button>
                ))}

                <button
                  type="button"
                  className="atelier-page-btn"
                  disabled={safePage >= totalPages}
                  onClick={() => goToPage(safePage + 1)}
                >
                  Next &rarr;
                </button>
              </nav>
            )}
          </>
        ) : (
          <div className="container text-center py-5" style={{ maxWidth: "540px" }}>
            <i className="bi bi-camera fs-1 d-block mb-3"></i>
            <h4 className="atelier-heading fw-normal mb-2">
              No Designs Match Your Selection
            </h4>
            <p className="text-muted-atelier small mb-0">
              Try clearing your filter pills or exploring another fabric edit.
            </p>
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

export default CategoryPage;
