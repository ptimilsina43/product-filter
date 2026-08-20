import React from "react";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="card-header">
        <span className="category-badge">{product.category}</span>
        <span className="product-id">#{product.id}</span>
      </div>
      <h3>{product.name}</h3>
      <p className="price">${product.price.toFixed(2)}</p>
    </div>
  );
}