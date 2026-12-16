import React from 'react';

function ProductCard({ title, price, inStock }) {
  return (
    <div className="col-4 mb-3">
      <div className="card">
        <div className="card-header">
          <h3>Title: {title}</h3>
        </div>
        <div className="card-body">
          <h5>Price: ₹ {price}</h5>
          <p>
            Status:
            <span className={inStock ? "text-success" : "text-danger"}>
              {inStock ? "In Stock" : "Out of Stock"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
