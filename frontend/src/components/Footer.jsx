import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAlert } from "../context/AlertContext";
import { API_BASE_URL } from "../api/config";
import BrandLogo from "./BrandLogo";

function Footer() {
  const { showAlert } = useAlert();
  const [email, setEmail] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    try {
      const res = await fetch(`${API_BASE_URL}/api/subscriptions/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (res.ok) {
        showAlert("Subscribed successfully.", "success");
        setEmail("");
      } else {
        showAlert(data.message || "Subscription failed", "error");
      }
    } catch (err) {
      console.error("SUBSCRIBE ERROR:", err);
      showAlert("Server error, please try again later", "error");
    }
  };

  return (
    <>
      <div className="tiffany-footer py-5">
        <div className="container py-3">
          {/* Tiffany-style centered Newsletter Sign-up */}
          <div className="text-center mx-auto pb-5 mb-5 border-bottom" style={{ maxWidth: "520px" }}>
            <p className="tiffany-kicker mb-2">BE THE FIRST TO KNOW</p>
            <h3 className="atelier-heading fs-3 mb-2">
              Join Ariba&apos;s Atelier Private List
            </h3>
            <p className="small text-muted-atelier mb-4">
              Receive seasonal collection previews, restock alerts, and complimentary gift privileges.
            </p>
            <form className="d-flex gap-2" onSubmit={handleSubscribe}>
              <input
                type="email"
                className="form-control atelier-input"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-atelier-primary flex-shrink-0">
                Sign Up
              </button>
            </form>
          </div>

          {/* Clean Multi-Column Directory */}
          <div className="row g-4 text-start">
            <div className="col-lg-4 col-md-6">
              <div className="mb-3">
                <BrandLogo compact />
              </div>
              <p className="small text-muted-atelier mb-3" style={{ maxWidth: "300px", lineHeight: 1.7 }}>
                Modest couture crafted in breathable Dubai Nida, Korean Georgette, and Medina Silk.
              </p>
              <button
                type="button"
                className="btn btn-atelier-outline btn-sm mb-3"
                onClick={() => window.dispatchEvent(new Event("ariba:openWelcome"))}
              >
                Pick a Gift (15% Off)
              </button>
            </div>

            <div className="col-lg-3 col-md-3 col-6">
              <p className="tiffany-kicker mb-3">Client Care</p>
              <ul className="list-unstyled d-flex flex-column gap-2">
                <li><Link to="/contact">Contact Us</Link></li>
                <li><Link to="/return">Return &amp; Exchange</Link></li>
                <li><Link to="/wishlist">Saved Wishlist</Link></li>
                <li>
                  <button
                    type="button"
                    className="btn btn-link p-0 text-decoration-none"
                    style={{ color: "#dfd2c2", fontSize: "0.84rem" }}
                    onClick={() => window.dispatchEvent(new Event("ariba:openSizeFinder"))}
                  >
                    Abaya Size &amp; Length Finder
                  </button>
                </li>
              </ul>
            </div>

            <div className="col-lg-3 col-md-3 col-6">
              <p className="tiffany-kicker mb-3">Our House</p>
              <ul className="list-unstyled d-flex flex-column gap-2">
                <li><Link to="/about">About Ariba&apos;s Atelier</Link></li>
                <li><Link to="/abaya">Signature Abayas</Link></li>
                <li><Link to="/coord-sets">Modest Co-ord Sets</Link></li>
                <li><Link to="/formal-hijab">Formal Hijabs</Link></li>
                <li><Link to="/hijab">Everyday Hijabs</Link></li>
                <li><Link to="/chadar">Namaz Chadars</Link></li>
                <li><Link to="/accessories">Accessories</Link></li>
              </ul>
            </div>

            <div className="col-lg-2 col-md-12">
              <p className="tiffany-kicker mb-3">Follow Us</p>
              <div className="d-flex gap-2">
                <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" className="social-icon" aria-label="Facebook">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="social-icon" aria-label="Instagram">
                  <i className="bi bi-instagram"></i>
                </a>
                <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" className="social-icon" aria-label="TikTok">
                  <i className="bi bi-tiktok"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="footer-bottom text-center py-3 px-3">
        &copy; ARIBA&apos;S ATELIER {new Date().getFullYear()} &bull; ALL RIGHTS RESERVED
      </footer>
    </>
  );
}

export default Footer;
