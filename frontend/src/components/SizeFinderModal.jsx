import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function SizeFinderModal() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [heightUnit, setHeightUnit] = useState("ft");
  const [feet, setFeet] = useState("5");
  const [inches, setInches] = useState("4");
  const [fitPref, setFitPref] = useState("classic");

  useEffect(() => {
    const openHandler = () => setOpen(true);
    window.addEventListener("ariba:openSizeFinder", openHandler);
    return () => window.removeEventListener("ariba:openSizeFinder", openHandler);
  }, []);

  const totalInches =
    heightUnit === "ft" ? Number(feet) * 12 + Number(inches) : Number(feet);

  const recommendedLength = (() => {
    let base = 54;
    if (totalInches <= 62) base = 52;
    else if (totalInches <= 65) base = 54;
    else if (totalInches <= 68) base = 56;
    else base = 58;

    if (fitPref === "extra-flow" && base < 58) base += 2;
    return base;
  })();

  if (!open) return null;

  return (
    <div className="welcome-backdrop" role="dialog" aria-modal="true">
      <div className="size-finder-modal shadow-lg p-4 p-md-5">
        <button
          type="button"
          className="welcome-close"
          onClick={() => setOpen(false)}
          aria-label="Close size finder"
        >
          <i className="bi bi-x-lg"></i>
        </button>

        <span className="atelier-eyebrow mb-2">ABAYA LENGTH &amp; SIZE FINDER</span>
        <h3 className="atelier-heading fw-bold mb-2">
          Find Your Perfect Modest Length
        </h3>
        <p className="text-muted-atelier small mb-4">
          Select your height and preferred hem drape for an effortless tailored recommendation.
        </p>

        <div className="row g-3 mb-4">
          <div className="col-6">
            <label className="small fw-semibold mb-1">Feet</label>
            <select
              className="form-select atelier-input"
              value={feet}
              onChange={(e) => {
                setHeightUnit("ft");
                setFeet(e.target.value);
              }}
            >
              <option value="4">4 ft</option>
              <option value="5">5 ft</option>
              <option value="6">6 ft</option>
            </select>
          </div>
          <div className="col-6">
            <label className="small fw-semibold mb-1">Inches</label>
            <select
              className="form-select atelier-input"
              value={inches}
              onChange={(e) => setInches(e.target.value)}
            >
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i} value={String(i)}>
                  {i} in
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-4">
          <label className="small fw-semibold d-block mb-2">Preferred Drape</label>
          <div className="d-flex gap-2">
            <button
              type="button"
              className={`filter-pill flex-grow-1 ${fitPref === "classic" ? "active" : ""}`}
              onClick={() => setFitPref("classic")}
            >
              Ankle-Skimming (Classic)
            </button>
            <button
              type="button"
              className={`filter-pill flex-grow-1 ${fitPref === "extra-flow" ? "active" : ""}`}
              onClick={() => setFitPref("extra-flow")}
            >
              Heels / Extra Flow (+2&quot;)
            </button>
          </div>
        </div>

        <div className="p-3 rounded-4 text-center mb-4" style={{ backgroundColor: "var(--bg-rose)" }}>
          <small className="text-muted-atelier d-block mb-1">
            RECOMMENDED ABAYA LENGTH
          </small>
          <div className="display-6 fw-bold" style={{ color: "var(--plum)" }}>
            Size {recommendedLength}&quot;
          </div>
          <small className="text-muted-atelier">
            Standard modest width with relaxed kimono/A-line ease
          </small>
        </div>

        <button
          type="button"
          className="btn btn-atelier-primary w-100"
          onClick={() => {
            setOpen(false);
            navigate("/abaya");
          }}
        >
          Shop Size {recommendedLength}&quot; Abayas
        </button>
      </div>
    </div>
  );
}

export default SizeFinderModal;
