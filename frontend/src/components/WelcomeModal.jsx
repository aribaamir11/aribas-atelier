import React, { useState, useEffect } from "react";
import { API_BASE_URL } from "../api/config";
import { useAlert } from "../context/AlertContext";

const WELCOME_STORAGE_KEY = "ariba_welcome_seen";
const PROMO_STORAGE_KEY = "ariba_promo_code";

function WelcomeModal() {
  const { showAlert } = useAlert();
  const [open, setOpen] = useState(false);
  const [showFloatingPill, setShowFloatingPill] = useState(
    () => !localStorage.getItem(PROMO_STORAGE_KEY)
  );
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [email, setEmail] = useState("");
  const [emailSaved, setEmailSaved] = useState(false);

  useEffect(() => {
    const alreadySeen = localStorage.getItem(WELCOME_STORAGE_KEY);
    let timer;
    if (!alreadySeen) {
      timer = setTimeout(() => {
        setOpen(true);
      }, 1500);
    }

    const openManually = () => setOpen(true);
    window.addEventListener("ariba:openWelcome", openManually);

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("ariba:openWelcome", openManually);
    };
  }, []);

  const closeModal = () => {
    localStorage.setItem(WELCOME_STORAGE_KEY, "true");
    setOpen(false);
  };

  const handlePickEnvelope = (idx) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(idx);
    localStorage.setItem(PROMO_STORAGE_KEY, "ARIBA15");
    localStorage.setItem(WELCOME_STORAGE_KEY, "true");
    setShowFloatingPill(false);
    showAlert("Welcome code ARIBA15 saved for Checkout.", "success");
  };

  const handleSaveEmail = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      await fetch(`${API_BASE_URL}/api/subscriptions/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } catch {
      // ignore if already subscribed
    }
    setEmailSaved(true);
    showAlert("Saved to our client list.", "success");
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText("ARIBA15");
      showAlert("Code ARIBA15 copied.", "success");
    } catch {
      showAlert("Use code ARIBA15 at checkout.", "info");
    }
  };

  return (
    <>
      {open && (
        <div className="welcome-backdrop" role="dialog" aria-modal="true">
          <div className="envelope-modal shadow-lg text-center">
            <button
              type="button"
              className="welcome-close"
              onClick={closeModal}
              aria-label="Close welcome envelope popup"
            >
              <i className="bi bi-x-lg"></i>
            </button>

            <p className="tiffany-kicker mb-2">ARIBA&apos;S ATELIER</p>
            <h2 className="envelope-title mb-1">Pick an Envelope</h2>
            <p className="envelope-subtitle mb-4">
              {selectedIdx === null
                ? "Select one to reveal your welcome privilege"
                : "15% Off & Complimentary Gift Packaging Unlocked"}
            </p>

            <div className="d-flex justify-content-center align-items-center gap-3 gap-md-4 my-3">
              {[0, 1, 2].map((idx) => {
                const isChosen = selectedIdx === idx;
                const isFaded = selectedIdx !== null && !isChosen;
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`envelope-btn ${isChosen ? "opened" : ""} ${
                      isFaded ? "faded" : ""
                    }`}
                    onClick={() => handlePickEnvelope(idx)}
                    aria-label={`Open gift envelope ${idx + 1}`}
                  >
                    <svg width="86" height="64" viewBox="0 0 88 66" fill="none">
                      <rect
                        x="2"
                        y="16"
                        width="84"
                        height="48"
                        fill="#F3ECE2"
                        stroke="#4A3528"
                        strokeWidth="1.5"
                      />
                      {isChosen ? (
                        <path
                          d="M2 16L44 2L86 16"
                          fill="#E6DACB"
                          stroke="#4A3528"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                        />
                      ) : (
                        <path
                          d="M2 16L44 41L86 16"
                          fill="#FAF6F0"
                          stroke="#4A3528"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                        />
                      )}
                      <circle cx="44" cy="25" r="4.5" fill="#2E1E16" />
                    </svg>
                    {isChosen && <span className="envelope-win-tag">15% OFF</span>}
                  </button>
                );
              })}
            </div>

            {selectedIdx === null ? (
              <p className="small text-muted-atelier mt-4 mb-0">
                Tap any envelope to open it
              </p>
            ) : (
              <div className="welcome-code-box p-3 p-md-4 mt-3 text-center">
                <p className="small text-muted-atelier mb-3">
                  Apply code <strong>ARIBA15</strong> at checkout for 15% off your first order.
                </p>

                <div className="d-inline-flex align-items-center gap-2 bg-white px-3 py-2 border mb-3">
                  <span className="welcome-code-text">ARIBA15</span>
                  <button
                    type="button"
                    className="btn btn-sm btn-atelier-primary py-1 px-3"
                    onClick={copyCode}
                  >
                    Copy
                  </button>
                </div>

                {!emailSaved ? (
                  <form onSubmit={handleSaveEmail} className="d-flex gap-2 mt-1">
                    <input
                      type="email"
                      className="form-control atelier-input"
                      placeholder="Email for new arrivals (optional)"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <button type="submit" className="btn btn-atelier-outline px-3">
                      Save
                    </button>
                  </form>
                ) : (
                  <div className="small text-success fw-medium">
                    Saved. Code ARIBA15 is ready at checkout.
                  </div>
                )}

                <button
                  type="button"
                  className="btn btn-atelier-primary w-100 mt-3"
                  onClick={closeModal}
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {!open && showFloatingPill && (
        <div className="floating-gift-pill shadow-sm">
          <button
            type="button"
            className="btn btn-sm border-0 d-inline-flex align-items-center gap-2 fw-medium"
            style={{ color: "#111111" }}
            onClick={() => setOpen(true)}
          >
            <i className="bi bi-gift"></i>
            <span>Pick a gift</span>
          </button>
          <button
            type="button"
            className="btn btn-sm border-0 ps-0 pe-2 text-muted"
            onClick={() => setShowFloatingPill(false)}
            aria-label="Hide gift button"
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
}

export default WelcomeModal;
