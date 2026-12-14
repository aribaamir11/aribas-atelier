import React from "react";

function BrandLogo({ compact = false }) {
  return (
    <span className="brand-logo-wrap d-inline-flex flex-column align-items-center text-center lh-1">
      <span
        className="brand-wordmark"
        style={{ fontSize: compact ? "1.15rem" : "1.65rem" }}
      >
        ARIBA&apos;S ATELIER
      </span>
      {!compact && (
        <span className="brand-submark">MODEST HOUSE &bull; EST. 2026</span>
      )}
    </span>
  );
}

export default BrandLogo;
