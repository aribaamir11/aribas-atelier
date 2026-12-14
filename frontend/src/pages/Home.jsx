import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import List from "../components/List";
import { fetchProducts } from "../api/products";
import { API_BASE_URL } from "../api/config";
import { useAlert } from "../context/AlertContext";

const FAQS = [
  {
    q: "How do I choose the right Abaya length?",
    a: "Our abayas come in lengths 52, 54, 56, and 58 inches. Open the Size & Length Finder from the menu to match your height.",
  },
  {
    q: "How does the first-order welcome gift work?",
    a: "Open any envelope in our welcome popup to reveal code ARIBA15 for 15% off at checkout along with complimentary gift packaging.",
  },
  {
    q: "How do product add-ons work?",
    a: "On any product page, tick matching scarves or pins to receive an automatic 8% add-on discount.",
  },
  {
    q: "How long does delivery take?",
    a: "Orders across Pakistan are dispatched within 24 hours and delivered in 2 to 4 working days.",
  },
];

const SHOP_CATEGORIES = [
  {
    title: "Abayas",
    countLabel: "25 Designs",
    img: "/src/assets/images/catalog/abayas/p03-1.jpg",
    hoverImg: "/src/assets/images/catalog/abayas/p03-2.jpg",
    to: "/abaya",
  },
  {
    title: "Co-ord Sets",
    countLabel: "12 Sets",
    img: "/src/assets/images/catalog/coord-sets/c04-1.jpg",
    hoverImg: "/src/assets/images/catalog/coord-sets/c04-2.jpg",
    to: "/coord-sets",
  },
  {
    title: "Formal Hijabs",
    countLabel: "16 Designs",
    img: "/src/assets/images/catalog/formal-hijabs/c09-1.jpg",
    hoverImg: "/src/assets/images/catalog/formal-hijabs/c09-2.jpg",
    to: "/formal-hijab",
  },
  {
    title: "Everyday Hijabs",
    countLabel: "13 Shades",
    img: "/src/assets/images/catalog/everyday-hijabs/c03-1.jpg",
    hoverImg: "/src/assets/images/catalog/everyday-hijabs/c03-2.jpg",
    to: "/hijab",
  },
  {
    title: "Namaz Chadars",
    countLabel: "14 Pieces",
    img: "/src/assets/images/catalog/chadars/c03-1.jpg",
    hoverImg: "/src/assets/images/catalog/chadars/c03-2.jpg",
    to: "/chadar",
  },
  {
    title: "Accessories",
    countLabel: "14 Essentials",
    img: "/src/assets/images/catalog/accessories/c01-1.jpg",
    hoverImg: "/src/assets/images/catalog/accessories/c01-2.jpg",
    to: "/accessories",
  },
];

function Home() {
  const navigate = useNavigate();
  const { showAlert } = useAlert();
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [catalog, setCatalog] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [feedbackForm, setFeedbackForm] = useState({
    name: "",
    city: "",
    productName: "",
    rating: 5,
    comment: "",
  });
  const [submittingFeedback, setSubmittingFeedback] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchProducts().then(setCatalog);
    fetch(`${API_BASE_URL}/api/reviews`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setReviews(data);
      })
      .catch(() => {});
  }, []);

  const toggleHeroSound = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    if (!feedbackForm.name.trim() || !feedbackForm.comment.trim()) return;
    setSubmittingFeedback(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feedbackForm),
      });
      const data = await res.json();
      if (res.ok && data.review) {
        setReviews((prev) => [data.review, ...prev]);
        setFeedbackForm({
          name: "",
          city: "",
          productName: "",
          rating: 5,
          comment: "",
        });
        showAlert("Thank you for sharing your feedback.", "success");
      } else {
        showAlert(data.message || "Could not submit feedback", "error");
      }
    } catch {
      showAlert("Server error while saving feedback", "error");
    } finally {
      setSubmittingFeedback(false);
    }
  };

  const abayaProducts = catalog.filter((p) => p.category === "abaya").slice(0, 8);
  const coordProducts = catalog.filter((p) => p.category === "coord-set").slice(0, 4);
  const formalHijabProducts = catalog.filter((p) => p.category === "formal-hijab").slice(0, 4);
  const hijabProducts = catalog.filter((p) => p.category === "hijab").slice(0, 4);
  const chadarProducts = catalog.filter((p) => p.category === "chadar").slice(0, 4);
  const accessoryProducts = catalog.filter((p) => p.category === "accessory").slice(0, 4);

  return (
    <>
      <Navbar />

      {/* 1. TIFFANY-STYLE FULL-BLEED CAMPAIGN HERO VIDEO */}
      <section className="hero-cinema">
        <video
          ref={videoRef}
          className="hero-cinema-video"
          src="/hero-campaign.mp4"
          poster="/src/assets/images/hero.png"
          autoPlay
          muted
          loop
          playsInline
        />

        <div className="hero-cinema-scrim">
          <div className="container text-center">
            <h1 className="hero-cinema-title mb-3">The Modest World</h1>
            <button
              type="button"
              className="btn hero-explore-btn"
              onClick={() => navigate("/abaya")}
            >
              Explore Now
            </button>
          </div>
        </div>

        <button
          type="button"
          className="hero-sound-toggle"
          onClick={toggleHeroSound}
          aria-label={isMuted ? "Turn sound on" : "Mute sound"}
          title={isMuted ? "Turn sound on" : "Mute sound"}
        >
          <i className={`bi ${isMuted ? "bi-volume-mute" : "bi-volume-up"}`}></i>
        </button>
      </section>

      {/* 2. MODERN GALLERY SHOP BY CATEGORY */}
      <section id="featured-collections" className="container my-5 py-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-2">
          <div>
            <p className="tiffany-kicker mb-1">THE COLLECTIONS</p>
            <h2 className="atelier-section-title mb-0">Shop by Category</h2>
          </div>
          <p className="text-muted-atelier small mb-0" style={{ maxWidth: "360px" }}>
            Hover any house collection to preview detail craft, or click through for curated modest staples.
          </p>
        </div>

        <div className="atelier-category-grid mt-2">
          {SHOP_CATEGORIES.map((col) => (
            <div
              key={col.title}
              className="tiffany-cat-tile"
              onClick={() => navigate(col.to)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") navigate(col.to);
              }}
            >
              <div className="tiffany-cat-img-wrap">
                <img
                  src={col.img}
                  alt={col.title}
                  className="tiffany-cat-img-main"
                  loading="lazy"
                />
                {col.hoverImg && (
                  <img
                    src={col.hoverImg}
                    alt={`${col.title} texture detail`}
                    className="tiffany-cat-img-hover"
                    loading="lazy"
                  />
                )}
              </div>
              <div className="tiffany-cat-meta">
                <span className="tiffany-cat-count">{col.countLabel}</span>
                <div className="tiffany-cat-label">
                  <span>{col.title}</span>
                  <span className="tiffany-cat-arrow">&rarr;</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ASYMMETRICAL EDITORIAL BLOCK 1 (TIFFANY TWO-COLUMN SPREAD) */}
      <section className="container my-5 py-3">
        <div className="row align-items-center g-0 border" style={{ borderColor: "var(--border-hairline)" }}>
          <div className="col-lg-6">
            <img
              src="/src/assets/images/catalog/abayas/p08-1.jpg"
              alt="The Obsidian Scallop-Trim Abaya"
              className="story-split-img"
            />
          </div>
          <div className="col-lg-6 p-4 p-md-5 text-center text-lg-start">
            <p className="tiffany-kicker mb-2">SIGNATURE SILHOUETTES</p>
            <h2 className="atelier-section-title mb-3">
              The Embroidered Nida Edit
            </h2>
            <p className="text-muted-atelier mb-4 small" style={{ maxWidth: "420px", lineHeight: 1.8 }}>
              Fluid A-line drapes accented with delicate scalloped cuff embroidery
              and hidden pockets — tailored for quiet evening grace.
            </p>
            <button
              type="button"
              className="btn btn-atelier-outline"
              onClick={() => navigate("/abaya?sub=Embroidered")}
            >
              Explore Embroidered Abayas
            </button>
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE ABAYAS GALLERY */}
      <section className="container my-5 py-3">
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <p className="tiffany-kicker mb-1">CURATED PIECES</p>
            <h2 className="atelier-section-title mb-0">Abayas</h2>
          </div>
          <button
            type="button"
            className="btn btn-link text-decoration-underline p-0 small"
            style={{ color: "var(--ink)", letterSpacing: "0.08em" }}
            onClick={() => navigate("/abaya")}
          >
            VIEW ALL
          </button>
        </div>
        <List products={abayaProducts} />
      </section>

      {/* 4B. MODEST CO-ORD SETS GALLERY */}
      {coordProducts.length > 0 && (
        <section className="container my-5 py-3">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <p className="tiffany-kicker mb-1">EFFORTLESS LAYERING</p>
              <h2 className="atelier-section-title mb-0">Modest Co-ord Sets</h2>
            </div>
            <button
              type="button"
              className="btn btn-link text-decoration-underline p-0 small"
              style={{ color: "var(--ink)", letterSpacing: "0.08em" }}
              onClick={() => navigate("/coord-sets")}
            >
              VIEW ALL
            </button>
          </div>
          <List products={coordProducts} />
        </section>
      )}

      {/* 5. WARM BEIGE CAMPAIGN BAND — FORMAL HIJABS */}
      <section className="beige-band py-5 my-5">
        <div className="container py-2">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <p className="tiffany-kicker mb-1">SILK &amp; ORGANZA</p>
              <h2 className="atelier-section-title mb-0">Formal Hijabs</h2>
            </div>
            <button
              type="button"
              className="btn btn-link text-decoration-underline p-0 small"
              style={{ color: "var(--ink)", letterSpacing: "0.08em" }}
              onClick={() => navigate("/formal-hijab")}
            >
              VIEW ALL
            </button>
          </div>
          <List products={formalHijabProducts} />
        </div>
      </section>

      {/* 6. ASYMMETRICAL EDITORIAL BLOCK 2 */}
      <section className="container my-5 py-3">
        <div className="row align-items-center g-0 border" style={{ borderColor: "var(--border-hairline)" }}>
          <div className="col-lg-6 p-4 p-md-5 text-center text-lg-start order-2 order-lg-1">
            <p className="tiffany-kicker mb-2">BESPOKE FIT GUIDE</p>
            <h2 className="atelier-section-title mb-3">
              Proportions Tailored to Your Height
            </h2>
            <p className="text-muted-atelier mb-4 small" style={{ maxWidth: "420px", lineHeight: 1.8 }}>
              From 52&quot; to 58&quot;, our interactive length finder matches your
              height and preferred heel drape for an effortless modest fit.
            </p>
            <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3">
              <button
                type="button"
                className="btn btn-atelier-primary"
                onClick={() => window.dispatchEvent(new Event("ariba:openSizeFinder"))}
              >
                Open Size Finder
              </button>
              <button
                type="button"
                className="btn btn-atelier-outline"
                onClick={() => navigate("/about")}
              >
                Our Story
              </button>
            </div>
          </div>
          <div className="col-lg-6 order-1 order-lg-2">
            <img
              src="/src/assets/images/catalog/abayas/p03-1.jpg"
              alt="Ariba's Atelier Tailored Length"
              className="story-split-img"
            />
          </div>
        </div>
      </section>

      {/* 7. EVERYDAY HIJABS, NAMAZ CHADARS & ACCESSORIES */}
      <section className="container my-5 py-3">
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <p className="tiffany-kicker mb-1">DAILY ESSENTIALS</p>
            <h2 className="atelier-section-title mb-0">Everyday Hijabs</h2>
          </div>
          <button
            type="button"
            className="btn btn-link text-decoration-underline p-0 small"
            style={{ color: "var(--ink)", letterSpacing: "0.08em" }}
            onClick={() => navigate("/hijab")}
          >
            VIEW ALL
          </button>
        </div>
        <List products={hijabProducts} />
      </section>

      <section className="container my-5 py-3">
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <p className="tiffany-kicker mb-1">PRAYER &amp; SERENITY</p>
            <h2 className="atelier-section-title mb-0">Namaz Chadars</h2>
          </div>
          <button
            type="button"
            className="btn btn-link text-decoration-underline p-0 small"
            style={{ color: "var(--ink)", letterSpacing: "0.08em" }}
            onClick={() => navigate("/chadar")}
          >
            VIEW ALL
          </button>
        </div>
        <List products={chadarProducts} />
      </section>

      {accessoryProducts.length > 0 && (
        <section className="container my-5 py-3">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <p className="tiffany-kicker mb-1">FINISHING DETAILS</p>
              <h2 className="atelier-section-title mb-0">Accessories</h2>
            </div>
            <button
              type="button"
              className="btn btn-link text-decoration-underline p-0 small"
              style={{ color: "var(--ink)", letterSpacing: "0.08em" }}
              onClick={() => navigate("/accessories")}
            >
              VIEW ALL
            </button>
          </div>
          <List products={accessoryProducts} />
        </section>
      )}

      {/* 8. CLIENT REFLECTIONS (CUSTOMER FEEDBACK) */}
      <section className="beige-band my-5 py-5">
        <div className="container py-2">
          <div className="text-center mb-5">
            <p className="tiffany-kicker mb-2">CLIENT REFLECTIONS</p>
            <h2 className="atelier-section-title">Customer Feedback</h2>
          </div>

          <div className="row g-4 mb-5">
            {reviews.slice(0, 6).map((rev, idx) => (
              <div className="col-md-4 col-sm-6" key={rev._id || idx}>
                <div className="testimonial-card d-flex flex-column justify-content-between">
                  <div>
                    <div className="mb-2 small">
                      {Array.from({ length: rev.rating || 5 }, (_, i) => (
                        <i key={i} className="bi bi-star-fill me-1"></i>
                      ))}
                    </div>
                    <p className="small mb-3" style={{ lineHeight: 1.75 }}>
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>
                  <div className="border-top pt-3 d-flex justify-content-between align-items-center">
                    <div>
                      <div className="fw-medium small">{rev.name}</div>
                      <small className="text-muted-atelier">{rev.city}</small>
                    </div>
                    {rev.productName && (
                      <small className="text-muted-atelier">{rev.productName}</small>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div
            className="mx-auto p-4 p-md-5 border"
            style={{ maxWidth: "660px", backgroundColor: "var(--bg-card)" }}
          >
            <p className="tiffany-kicker text-center mb-1">WRITE A REVIEW</p>
            <h4 className="atelier-heading text-center mb-4">
              Share Your Experience
            </h4>
            <form onSubmit={handleFeedbackSubmit} className="row g-3">
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control atelier-input"
                  placeholder="Your Name"
                  value={feedbackForm.name}
                  onChange={(e) =>
                    setFeedbackForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control atelier-input"
                  placeholder="City"
                  value={feedbackForm.city}
                  onChange={(e) =>
                    setFeedbackForm((prev) => ({ ...prev, city: e.target.value }))
                  }
                />
              </div>
              <div className="col-md-8">
                <input
                  type="text"
                  className="form-control atelier-input"
                  placeholder="Piece Purchased (optional)"
                  value={feedbackForm.productName}
                  onChange={(e) =>
                    setFeedbackForm((prev) => ({ ...prev, productName: e.target.value }))
                  }
                />
              </div>
              <div className="col-md-4">
                <select
                  className="form-select atelier-input"
                  value={feedbackForm.rating}
                  onChange={(e) =>
                    setFeedbackForm((prev) => ({ ...prev, rating: Number(e.target.value) }))
                  }
                >
                  <option value={5}>5 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={3}>3 Stars</option>
                </select>
              </div>
              <div className="col-12">
                <textarea
                  className="form-control atelier-input"
                  rows="3"
                  placeholder="Share your thoughts on fabric, fit, or service..."
                  value={feedbackForm.comment}
                  onChange={(e) =>
                    setFeedbackForm((prev) => ({ ...prev, comment: e.target.value }))
                  }
                  required
                ></textarea>
              </div>
              <div className="col-12 text-center mt-3">
                <button
                  type="submit"
                  className="btn btn-atelier-primary"
                  disabled={submittingFeedback}
                >
                  {submittingFeedback ? "Submitting..." : "Submit Feedback"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 9. MINIMAL FAQ */}
      <section className="container my-5 py-3" style={{ maxWidth: "780px" }}>
        <div className="text-center mb-4">
          <p className="tiffany-kicker mb-2">CLIENT GUIDE</p>
          <h2 className="atelier-section-title">Frequently Asked Questions</h2>
        </div>

        <div className="accordion atelier-accordion" id="atelierFaq">
          {FAQS.map((item, idx) => (
            <div className="accordion-item" key={item.q}>
              <h3 className="accordion-header">
                <button
                  className={`accordion-button ${idx !== 0 ? "collapsed" : ""}`}
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#faq-${idx}`}
                >
                  {item.q}
                </button>
              </h3>
              <div
                id={`faq-${idx}`}
                className={`accordion-collapse collapse ${idx === 0 ? "show" : ""}`}
                data-bs-parent="#atelierFaq"
              >
                <div className="accordion-body text-muted-atelier small px-1" style={{ lineHeight: 1.75 }}>
                  {item.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;
