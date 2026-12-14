import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { API_BASE_URL } from "../api/config";

const CONCIERGE_SERVICES = [
  {
    icon: "bi-chat-dots",
    title: "Speak With a Stylist",
    subject: "Styling Consultation",
    desc: "Match chiffon, silk, and embroidery shades with your seasonal wardrobe.",
    cta: "Ask a Question",
  },
  {
    icon: "bi-calendar2-check",
    title: "Book an Appointment",
    subject: "Private Boutique Appointment",
    desc: "Reserve a dedicated one-on-one session for Eid, Nikkah, or bespoke length fitting.",
    cta: "Schedule Visit",
  },
  {
    icon: "bi-rulers",
    title: "Length & Fit Concierge",
    subject: "Custom Abaya Length Inquiry",
    desc: "Receive exact sleeve and hem guidance from 52\" to 58\" tailored to your height.",
    cta: "Open Size Finder",
    action: "sizeFinder",
  },
  {
    icon: "bi-arrow-repeat",
    title: "Orders & Exchanges",
    subject: "Order / Exchange Request",
    desc: "Track nationwide courier dispatch or arrange a seamless size exchange within 3 days.",
    cta: "View Policy",
    action: "returnPolicy",
  },
];

const CARE_FAQS = [
  {
    q: "How quickly does Ariba's Atelier Client Care respond?",
    a: "Our Client Care specialists respond to boutique inquiries and WhatsApp messages daily between 10:00 AM and 9:00 PM PKT, typically within 2–4 hours.",
  },
  {
    q: "Can I request custom sleeve or abaya hem alterations?",
    a: "Yes — select 'Custom Abaya Length Inquiry' in the concierge form with your height and preferred inch length (50\"–60\").",
  },
  {
    q: "Is complimentary gift packaging available on all orders?",
    a: "Every Ariba's Atelier piece arrives wrapped in signature champagne keepsake packaging at no extra cost.",
  },
];

function Contact() {
  const location = useLocation();
  const navigate = useNavigate();
  const formRef = useRef(null);
  const intentParam = new URLSearchParams(location.search).get("intent") || "";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject:
      intentParam === "appointment" ? "Private Boutique Appointment" : "General Inquiry",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("info");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const selectService = (svc) => {
    if (svc.action === "sizeFinder") {
      window.dispatchEvent(new Event("ariba:openSizeFinder"));
      return;
    }
    if (svc.action === "returnPolicy") {
      navigate("/return");
      return;
    }
    setForm((prev) => ({ ...prev, subject: svc.subject }));
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const validate = () => {
    let err = {};
    if (!form.name.trim()) err.name = "Name is required";
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!form.email.trim()) {
      err.email = "Email is required";
    } else if (!emailPattern.test(form.email)) {
      err.email = "Enter a valid email";
    }
    if (!form.message.trim()) err.message = "Message is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setMsgType("info");

    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/contacts/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      setLoading(false);

      if (res.ok) {
        setMsg(
          "Your Client Care request has been logged. An Atelier specialist will respond within 24 hours."
        );
        setMsgType("success");
        setForm({ name: "", email: "", subject: "General Inquiry", message: "" });
      } else {
        setMsg(data.message || "Failed to send message");
        setMsgType("danger");
      }
    } catch (err) {
      setLoading(false);
      console.error("CONTACT ERROR:", err);
      setMsg("Server error, please try again later");
      setMsgType("danger");
    }
  };

  return (
    <>
      <Navbar />

      {/* TIFFANY-STYLE CLIENT CARE HEADER */}
      <section className="category-hero text-center">
        <div className="container">
          <p className="tiffany-kicker mb-2">ATELIER CONCIERGE DESK</p>
          <h1 className="atelier-section-title mb-2">Client Care</h1>
          <p className="text-muted-atelier mx-auto mb-0" style={{ maxWidth: "590px", lineHeight: 1.75 }}>
            From private bridal &amp; Eid styling appointments to custom abaya length guidance,
            our specialists are delighted to assist you.
          </p>
        </div>
      </section>

      {/* 4 CONCIERGE PILLAR CARDS */}
      <section className="container my-5 py-2">
        <div className="row g-3 g-md-4">
          {CONCIERGE_SERVICES.map((svc) => (
            <div className="col-lg-3 col-md-6" key={svc.title}>
              <div
                className="care-pillar-card d-flex flex-column justify-content-between"
                onClick={() => selectService(svc)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") selectService(svc);
                }}
              >
                <div>
                  <i className={`bi ${svc.icon} fs-3 d-block mb-3`} style={{ color: "var(--cocoa)" }}></i>
                  <h5 className="atelier-heading fw-normal mb-2">{svc.title}</h5>
                  <p className="text-muted-atelier small mb-4" style={{ lineHeight: 1.7 }}>
                    {svc.desc}
                  </p>
                </div>
                <span
                  className="small text-decoration-underline text-uppercase"
                  style={{ letterSpacing: "0.1em", fontSize: "0.72rem", color: "var(--ink)" }}
                >
                  {svc.cta} &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TWO-COLUMN BOUTIQUE DIRECTORY & APPOINTMENT / MESSAGE FORM */}
      <section className="beige-band py-5 my-4" ref={formRef}>
        <div className="container py-2">
          <div className="row g-4 g-lg-5 align-items-stretch">
            <div className="col-lg-5 text-start">
              <div className="fabric-card d-flex flex-column justify-content-between">
                <div>
                  <p className="tiffany-kicker mb-2">PRIVATE CLIENT SERVICES</p>
                  <h3 className="atelier-heading fw-normal mb-3">
                    Ariba&apos;s Atelier Flagship Desk
                  </h3>
                  <p className="text-muted-atelier small mb-4" style={{ lineHeight: 1.8 }}>
                    Connect directly via WhatsApp, email, or schedule a complimentary styling consultation.
                  </p>

                  <div className="border-top pt-3 mb-3 d-flex align-items-start gap-3">
                    <i className="bi bi-geo-alt fs-5"></i>
                    <div>
                      <div className="small fw-semibold">Atelier Flagship</div>
                      <span className="text-muted-atelier small">
                        Clifton Block 4, Karachi, Pakistan
                      </span>
                    </div>
                  </div>

                  <div className="border-top pt-3 mb-3 d-flex align-items-start gap-3">
                    <i className="bi bi-clock fs-5"></i>
                    <div>
                      <div className="small fw-semibold">Concierge Hours</div>
                      <span className="text-muted-atelier small">
                        Monday – Saturday: 10:00 AM – 9:00 PM PKT
                      </span>
                    </div>
                  </div>

                  <div className="border-top pt-3 mb-3 d-flex align-items-start gap-3">
                    <i className="bi bi-telephone fs-5"></i>
                    <div>
                      <div className="small fw-semibold">Phone &amp; WhatsApp Stylist</div>
                      <span className="text-muted-atelier small">+92 300 1234567</span>
                    </div>
                  </div>

                  <div className="border-top pt-3 mb-4 d-flex align-items-start gap-3">
                    <i className="bi bi-envelope fs-5"></i>
                    <div>
                      <div className="small fw-semibold">Client Care Email</div>
                      <span className="text-muted-atelier small">care@aribasatelier.com</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-top d-flex flex-wrap gap-2">
                  <a
                    href="https://wa.me/923001234567"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-atelier-primary flex-grow-1"
                  >
                    <i className="bi bi-whatsapp me-2"></i>WhatsApp Concierge
                  </a>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <form
                onSubmit={handleSubmit}
                className="p-4 p-md-5 border text-start h-100"
                style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-hairline)" }}
              >
                <p className="tiffany-kicker mb-1">SUBMIT AN INQUIRY</p>
                <h3 className="atelier-heading fw-normal mb-4">
                  Message Client Care or Book an Appointment
                </h3>
                {msg && <div className={`alert alert-${msgType} py-2 small rounded-0`}>{msg}</div>}

                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="small fw-semibold mb-1">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="form-control atelier-input"
                      placeholder="Full name"
                    />
                    {errors.name && <p className="text-danger small mt-1 mb-0">{errors.name}</p>}
                  </div>

                  <div className="col-md-6">
                    <label className="small fw-semibold mb-1">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className="form-control atelier-input"
                      placeholder="name@example.com"
                    />
                    {errors.email && <p className="text-danger small mt-1 mb-0">{errors.email}</p>}
                  </div>

                  <div className="col-12">
                    <label className="small fw-semibold mb-1">Inquiry Topic</label>
                    <select
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="form-select atelier-input"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Private Boutique Appointment">Private Boutique Appointment</option>
                      <option value="Custom Abaya Length Inquiry">Custom Abaya Length Inquiry</option>
                      <option value="Styling Consultation">Styling Consultation</option>
                      <option value="Order / Exchange Request">Order / Exchange Request</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="small fw-semibold mb-1">How Can We Help?</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      className="form-control atelier-input"
                      rows="4"
                      placeholder="Share your preferred piece name, size height, order number, or preferred appointment date..."
                    ></textarea>
                    {errors.message && <p className="text-danger small mt-1 mb-0">{errors.message}</p>}
                  </div>

                  <div className="col-12 pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn btn-atelier-primary w-100"
                    >
                      {loading ? "Sending Request..." : "Submit Concierge Request"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENT CARE FAQ ACCORDION */}
      <section className="container my-5 py-3" style={{ maxWidth: "780px" }}>
        <div className="text-center mb-4">
          <p className="tiffany-kicker mb-2">CONCIERGE ANSWERS</p>
          <h2 className="atelier-section-title">Client Care FAQs</h2>
        </div>
        <div className="accordion atelier-accordion" id="careFaq">
          {CARE_FAQS.map((item, idx) => (
            <div className="accordion-item" key={item.q}>
              <h3 className="accordion-header">
                <button
                  className={`accordion-button ${idx !== 0 ? "collapsed" : ""}`}
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#care-faq-${idx}`}
                >
                  {item.q}
                </button>
              </h3>
              <div
                id={`care-faq-${idx}`}
                className={`accordion-collapse collapse ${idx === 0 ? "show" : ""}`}
                data-bs-parent="#careFaq"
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

export default Contact;
