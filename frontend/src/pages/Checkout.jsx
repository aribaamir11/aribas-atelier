import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAlert } from "../context/AlertContext";
import { API_BASE_URL } from "../api/config";

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { showAlert } = useAlert();
  const params = new URLSearchParams(location.search);
  const isCartMode = params.get("mode") === "cart";

  const [items] = useState(() => {
    if (isCartMode) {
      try {
        const stored = JSON.parse(localStorage.getItem("cart")) || [];
        if (stored.length > 0) return stored;
      } catch {
        // fallback below
      }
    }
    return [
      {
        name: params.get("name") || "Ariba's Atelier Piece",
        price: Number(params.get("price")) || 0,
        img: params.get("img") || "/src/assets/images/catalog/abayas/p08-1.jpg",
        quantity: Number(params.get("quantity")) || 1,
        size: params.get("size") || "",
      },
    ];
  });

  const [form, setForm] = useState({
    contact: "",
    country: "Pakistan",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    phone: "",
  });

  const [promoInput, setPromoInput] = useState(
    () => localStorage.getItem("ariba_promo_code") || ""
  );
  const [appliedPromo, setAppliedPromo] = useState(
    () => localStorage.getItem("ariba_promo_code") === "ARIBA15"
  );
  const [errors, setErrors] = useState({});

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * (item.quantity || 1),
    0
  );
  const discount = appliedPromo ? Math.round(subtotal * 0.15) : 0;
  const shipping = subtotal - discount >= 5000 ? 0 : 200;
  const total = Math.max(0, subtotal - discount + shipping);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const applyPromoCode = () => {
    if (promoInput.trim().toUpperCase() === "ARIBA15") {
      setAppliedPromo(true);
      localStorage.setItem("ariba_promo_code", "ARIBA15");
      showAlert("Code ARIBA15 applied (15% off).", "success");
    } else {
      setAppliedPromo(false);
      showAlert("Invalid promo code. Try ARIBA15.", "warning");
    }
  };

  const validate = () => {
    let err = {};
    if (!form.contact.trim()) err.contact = "Contact information is required";
    if (!form.country.trim()) err.country = "Country required";
    if (!form.firstName.trim()) err.firstName = "First name required";
    if (!form.lastName.trim()) err.lastName = "Last name required";
    if (!form.address.trim()) err.address = "Address required";

    const phonePattern = /^03\d{9}$/;
    if (!form.phone.trim()) {
      err.phone = "Phone required";
    } else if (!phonePattern.test(form.phone)) {
      err.phone = "Enter valid format: 03XXXXXXXXX";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const token = localStorage.getItem("token");
    if (!token) {
      showAlert("Please sign in first to complete checkout.", "warning");
      navigate("/login");
      return;
    }

    const summaryName =
      items.length === 1
        ? items[0].size
          ? `${items[0].name} (${items[0].size})`
          : items[0].name
        : `${items[0].name} + ${items.length - 1} more item(s)`;

    const totalQty = items.reduce((s, i) => s + (i.quantity || 1), 0);

    try {
      const res = await fetch(`${API_BASE_URL}/api/orders/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          product: {
            name: summaryName,
            price: Number(items[0].price),
            img: items[0].img,
          },
          quantity: totalQty,
          totalPrice: total,
          shippingDetails: form,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        if (isCartMode) {
          localStorage.removeItem("cart");
          window.dispatchEvent(new Event("cartUpdated"));
        }
        showAlert("Order placed successfully.", "success");
        navigate("/");
      } else {
        showAlert(data.message || "Order failed", "error");
      }
    } catch (err) {
      console.error("ORDER ERROR:", err);
      showAlert("Server error, try again later", "error");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container my-5">
        <div className="row g-5">
          {/* LEFT SIDE */}
          <div className="col-lg-7">
            <form
              onSubmit={handleSubmit}
              className="p-4 p-md-5 rounded-3 border shadow-sm"
              style={{ backgroundColor: "var(--bg-card)" }}
            >
              <h2 className="atelier-section-title mb-4">Delivery Details</h2>

              <h6 className="fw-semibold mb-2">Contact</h6>
              <input
                type="text"
                name="contact"
                placeholder="Email or mobile phone number"
                className="form-control atelier-input mb-1"
                value={form.contact}
                onChange={handleChange}
              />
              {errors.contact && <p className="text-danger small">{errors.contact}</p>}

              <h6 className="fw-semibold mt-4 mb-2">Shipping Address</h6>
              <input
                name="country"
                placeholder="Country / Region"
                className="form-control atelier-input mb-2"
                value={form.country}
                onChange={handleChange}
              />
              {errors.country && <p className="text-danger small">{errors.country}</p>}

              <div className="row g-2">
                <div className="col-md-6">
                  <input
                    name="firstName"
                    placeholder="First name"
                    className="form-control atelier-input mb-2"
                    value={form.firstName}
                    onChange={handleChange}
                  />
                  {errors.firstName && <p className="text-danger small">{errors.firstName}</p>}
                </div>

                <div className="col-md-6">
                  <input
                    name="lastName"
                    placeholder="Last name"
                    className="form-control atelier-input mb-2"
                    value={form.lastName}
                    onChange={handleChange}
                  />
                  {errors.lastName && <p className="text-danger small">{errors.lastName}</p>}
                </div>
              </div>

              <textarea
                name="address"
                placeholder="Street address"
                className="form-control atelier-input mb-2"
                value={form.address}
                onChange={handleChange}
              />
              {errors.address && <p className="text-danger small">{errors.address}</p>}

              <div className="row g-2 mb-2">
                <div className="col-md-6">
                  <input
                    name="apartment"
                    placeholder="Apartment / Suite (optional)"
                    className="form-control atelier-input"
                    value={form.apartment}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    name="city"
                    placeholder="City"
                    className="form-control atelier-input"
                    value={form.city}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <input
                name="phone"
                placeholder="Phone (03XXXXXXXXX)"
                className="form-control atelier-input mt-2 mb-1"
                value={form.phone}
                onChange={handleChange}
              />
              {errors.phone && <p className="text-danger small">{errors.phone}</p>}

              <h6 className="fw-semibold mt-4 mb-2">Payment Method</h6>
              <input
                className="form-control atelier-input mb-4"
                value="Cash on Delivery (COD)"
                readOnly
              />

              <button type="submit" className="btn btn-atelier-primary w-100">
                Confirm Order &bull; Rs. {total.toLocaleString()}
              </button>
            </form>
          </div>

          {/* RIGHT SIDE SUMMARY */}
          <div className="col-lg-5">
            <div
              className="p-4 rounded-3 border"
              style={{ backgroundColor: "var(--bg-soft)", position: "sticky", top: "105px" }}
            >
              <h4 className="atelier-heading fw-semibold mb-4">Order Summary</h4>

              <div className="d-flex flex-column gap-3 mb-4">
                {items.map((item, idx) => (
                  <div className="d-flex align-items-center" key={`${item.name}-${idx}`}>
                    <img
                      src={item.img}
                      alt={item.name}
                      style={{ width: "62px", height: "78px", objectFit: "cover", borderRadius: "8px" }}
                    />
                    <div className="ms-3">
                      <div className="fw-semibold small">{item.name}</div>
                      <small className="text-muted-atelier d-block">
                        Qty: {item.quantity || 1}
                        {item.size && !String(item.size).includes("180") ? ` · ${item.size}` : ""}
                      </small>
                    </div>
                    <div className="ms-auto fw-semibold small">
                      Rs. {(Number(item.price || 0) * (item.quantity || 1)).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              <div className="input-group mb-3">
                <input
                  type="text"
                  className="form-control atelier-input"
                  placeholder="Promo code (e.g. ARIBA15)"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                />
                <button
                  type="button"
                  className="btn btn-atelier-primary"
                  onClick={applyPromoCode}
                >
                  Apply
                </button>
              </div>

              <div className="d-flex justify-content-between small mb-2">
                <span className="text-muted-atelier">Subtotal</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>

              {discount > 0 && (
                <div className="d-flex justify-content-between small text-success mb-2">
                  <span>Welcome Gift (ARIBA15)</span>
                  <span>- Rs. {discount.toLocaleString()}</span>
                </div>
              )}

              <div className="d-flex justify-content-between small mb-2">
                <span className="text-muted-atelier">Shipping</span>
                <span>{shipping === 0 ? "FREE" : `Rs. ${shipping}`}</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between fw-bold fs-5">
                <span>Total</span>
                <span>Rs. {total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Checkout;
