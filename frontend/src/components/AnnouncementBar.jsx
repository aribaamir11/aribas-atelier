import React, { useState, useEffect } from "react";

const TAGLINES = [
  "Complimentary Gift Packaging on Every Ariba's Atelier Order",
  "Enjoy 15% Off Your First Order — Use Code ARIBA15",
  "Free Nationwide Delivery on Orders Above Rs. 5,000",
  "Crafted in Breathable Dubai Nida, Korean Georgette & Medina Silk",
];

function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TAGLINES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused]);

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TAGLINES.length) % TAGLINES.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TAGLINES.length);
  };

  return (
    <>
      <div className="tiffany-top-accent" />
      <div
        className="announcement-bar"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="container d-flex align-items-center justify-content-between gap-2">
          <button
            type="button"
            className="announcement-arrow"
            onClick={handlePrev}
            aria-label="Previous announcement"
          >
            <i className="bi bi-chevron-left"></i>
          </button>

          <div className="announcement-track text-center flex-grow-1">
            <div key={index} className="announcement-slide">
              <span>{TAGLINES[index]}</span>
            </div>
          </div>

          <button
            type="button"
            className="announcement-arrow"
            onClick={handleNext}
            aria-label="Next announcement"
          >
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>
      </div>
    </>
  );
}

export default AnnouncementBar;
