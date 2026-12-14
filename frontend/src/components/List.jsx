import React from "react";
import Card from "./Card";

function List({ products = [], columns = 4 }) {
  if (products.length === 0) {
    return (
      <div className="container text-center py-5">
        <p className="text-muted-atelier mb-0">No pieces match this filter.</p>
      </div>
    );
  }

  if (columns === 5) {
    return (
      <div className="container">
        <div className="atelier-grid-5col">
          {products.map((item) => (
            <div key={item._id || item.slug || item.id || item.name}>
              <Card product={item} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="row g-4">
        {products.map((item) => (
          <div
            className="col-lg-3 col-md-4 col-6"
            key={item._id || item.slug || item.id || item.name}
          >
            <Card product={item} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default List;
