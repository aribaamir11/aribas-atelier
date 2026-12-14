import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const HOUSE_PILLARS = [
  {
    icon: "bi-wind",
    title: "Breathable Heritage Weaves",
    text: "Hand-selected Dubai Nida, Korean Georgette, Medina Silk, and Swiss Cotton crafted for all-season breathability.",
  },
  {
    icon: "bi-scissors",
    title: "Architectural Modest Fit",
    text: "Tailored lengths from 52\" to 58\" with concealed pockets and graceful kimono and A-line sleeves.",
  },
  {
    icon: "bi-gift",
    title: "Complimentary Atelier Presentation",
    text: "Every order arrives folded in warm champagne keepsake wrapping ready for Eid, Umrah, or everyday gifting.",
  },
];

function About() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />

      <section className="category-hero text-center">
        <div className="container">
          <p className="tiffany-kicker mb-2">OUR MODEST HOUSE</p>
          <h1 className="atelier-section-title">About Ariba&apos;s Atelier</h1>
          <p className="text-muted-atelier mx-auto mb-0" style={{ maxWidth: "580px" }}>
            Thoughtful modest fashion combining breathable textiles with clean architectural proportions.
          </p>
        </div>
      </section>

      <section className="container my-5 py-2">
        <div className="row align-items-center g-0 border" style={{ borderColor: "var(--border-hairline)" }}>
          <div className="col-lg-6">
            <img
              src="/src/assets/images/catalog/abayas/p03-1.jpg"
              alt="Ariba's Atelier Story"
              className="story-split-img"
            />
          </div>

          <div className="col-lg-6 p-4 p-md-5 text-start">
            <p className="tiffany-kicker mb-2">THE PHILOSOPHY</p>
            <h2 className="atelier-section-title mb-3">Simplicity, Comfort &amp; Grace</h2>
            <p className="text-muted-atelier mb-3" style={{ lineHeight: 1.8 }}>
              <strong>Ariba&apos;s Atelier</strong> was created with a clear vision: making modest
              wardrobes feel effortless, breathable, and timeless every day of the week.
            </p>
            <p className="text-muted-atelier mb-3" style={{ lineHeight: 1.8 }}>
              Across six curated collections — Signature Abayas, Co-ord Sets, Formal &amp; Everyday Hijabs,
              Namaz Chadars, and finishing Accessories — every silhouette is tailored for quiet confidence.
            </p>
            <div className="d-flex flex-wrap gap-3 mt-4">
              <button
                type="button"
                className="btn btn-atelier-primary"
                onClick={() => navigate("/abaya")}
              >
                Explore Abayas
              </button>
              <button
                type="button"
                className="btn btn-atelier-outline"
                onClick={() => navigate("/contact")}
              >
                Visit Client Care
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="beige-band py-5 my-4">
        <div className="container py-2">
          <div className="text-center mb-4">
            <p className="tiffany-kicker mb-1">THE ATELIER STANDARD</p>
            <h2 className="atelier-section-title">Craftsmanship &amp; Care</h2>
          </div>
          <div className="row g-4">
            {HOUSE_PILLARS.map((pillar) => (
              <div className="col-md-4" key={pillar.title}>
                <div className="fabric-card text-start">
                  <i className={`bi ${pillar.icon} fs-3 d-block mb-3`} style={{ color: "var(--cocoa)" }}></i>
                  <h5 className="atelier-heading fw-normal mb-2">{pillar.title}</h5>
                  <p className="text-muted-atelier small mb-0" style={{ lineHeight: 1.75 }}>
                    {pillar.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default About;
