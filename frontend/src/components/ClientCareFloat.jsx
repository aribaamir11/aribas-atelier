import React from "react";
import { Link, useLocation } from "react-router-dom";

function ClientCareFloat() {
  const location = useLocation();
  if (location.pathname === "/contact") return null;

  return (
    <Link
      to="/contact"
      className="client-care-float"
      aria-label="Open Client Care Concierge"
      title="Client Care Concierge"
    >
      <i className="bi bi-bell fs-6"></i>
      <span>Client Care</span>
    </Link>
  );
}

export default ClientCareFloat;
