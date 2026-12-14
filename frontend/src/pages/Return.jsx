import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Return() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const rules = [
    {
      step: "01",
      title: "Sale & Promotional Pieces",
      body: "Items acquired during archival or seasonal markdown events are final sale and non-exchangeable unless received defective or damaged.",
    },
    {
      step: "02",
      title: "Eligibility for Size or Item Exchange",
      body: "Exchanges are welcomed if an item arrives faulty, incorrect, or needs a length adjustment. Pieces must remain unworn, unwashed, and in original atelier packaging with tags attached.",
    },
    {
      step: "03",
      title: "3-Day Concierge Window",
      body: "Notify our Client Care team within 3 working days of delivery so our Karachi dispatch desk can reserve your replacement piece immediately.",
    },
    {
      step: "04",
      title: "Submitting an Exchange Request",
      body: "Share your order number and a quick photograph via our Client Care Concierge page or WhatsApp support desk.",
    },
    {
      step: "05",
      title: "Complimentary Fault Return Courier",
      body: "Standard courier charges apply only to personal size exchanges; if any piece arrives defective or incorrect, Ariba's Atelier covers all return shipping.",
    },
  ];

  return (
    <>
      <Navbar />

      <section className="category-hero text-center">
        <div className="container">
          <p className="tiffany-kicker mb-2">CLIENT CARE GUIDELINES</p>
          <h1 className="atelier-section-title">Return &amp; Exchange Policy</h1>
          <p className="text-muted-atelier mx-auto mb-0" style={{ maxWidth: "560px" }}>
            Transparent white-glove exchange care for every Ariba&apos;s Atelier order.
          </p>
        </div>
      </section>

      <div className="container my-5 py-2" style={{ maxWidth: "820px" }}>
        <div className="d-flex flex-column gap-3">
          {rules.map((rule) => (
            <div className="fabric-card d-flex align-items-start gap-3" key={rule.step}>
              <span
                className="tiffany-kicker flex-shrink-0 pt-1"
                style={{ color: "var(--cocoa)", minWidth: "28px" }}
              >
                {rule.step}
              </span>
              <div>
                <h5 className="atelier-heading fw-normal mb-1">{rule.title}</h5>
                <p className="text-muted-atelier small mb-0" style={{ lineHeight: 1.75 }}>
                  {rule.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5 d-flex flex-wrap justify-content-center gap-3">
          <button
            type="button"
            className="btn btn-atelier-primary"
            onClick={() => navigate("/contact")}
          >
            Open Client Care Desk
          </button>
          <a
            href="https://wa.me/923001234567"
            target="_blank"
            rel="noreferrer"
            className="btn btn-atelier-outline"
          >
            <i className="bi bi-whatsapp me-2"></i>Message WhatsApp Concierge
          </a>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Return;
