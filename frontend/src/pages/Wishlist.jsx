import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import List from "../components/List";
import catalogData from "../products.json";

function hydrateWishlist() {
  try {
    const raw = JSON.parse(localStorage.getItem("wishlist")) || [];
    return raw.map((item) => {
      const match = catalogData.find(
        (p) =>
          (item.slug && p.slug === item.slug) ||
          p.name.toLowerCase() === String(item.name || "").toLowerCase()
      );
      return match ? { ...match, ...item, images: match.images, img: match.img } : item;
    });
  } catch {
    return [];
  }
}

const Wishlist = () => {
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState(() => hydrateWishlist());

  useEffect(() => {
    window.scrollTo(0, 0);
    const handleUpdate = () => setWishlist(hydrateWishlist());
    window.addEventListener("wishlistUpdated", handleUpdate);
    return () => window.removeEventListener("wishlistUpdated", handleUpdate);
  }, []);

  return (
    <>
      <Navbar />

      <section className="category-hero text-center">
        <div className="container">
          <p className="tiffany-kicker mb-2">PERSONAL CURATION</p>
          <h1 className="atelier-section-title">Your Saved Wishlist</h1>
          <p className="text-muted-atelier mx-auto mb-0" style={{ maxWidth: "560px" }}>
            Hover any saved piece to preview its close-up textile details, or open to select your fit.
          </p>
        </div>
      </section>

      <div className="container my-5 py-2">
        {wishlist.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-heart fs-1 text-plum d-block mb-3"></i>
            <p className="text-muted-atelier mb-3">Your wishlist is currently empty.</p>
            <button
              type="button"
              className="btn btn-atelier-primary"
              onClick={() => navigate("/abaya")}
            >
              Explore Collections
            </button>
          </div>
        ) : (
          <List products={wishlist} columns={wishlist.length >= 5 ? 5 : 4} />
        )}
      </div>

      <Footer />
    </>
  );
};

export default Wishlist;
