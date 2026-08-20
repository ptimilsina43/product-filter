import React from "react";
import ProductCard from "./ProductCard";

export default function ProductList({ products }) {
  if (products.length === 0) {
    return <div className="no-products">No products found</div>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
