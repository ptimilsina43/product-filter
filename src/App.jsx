import React, { useState, useMemo } from "react";
import { PRODUCTS } from "./products";
import SearchBar from "./SearchBar";
import Filter from "./Filter";
import ProductList from "./ProductList";
import "./App.css";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  // Extract unique categories dynamically
  const categories = useMemo(() => {
    return Array.from(new Set(PRODUCTS.map((p) => p.category)));
  }, []);

  // Filter and Sort Pipeline
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // 1. Search filter (case-insensitive)
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      // 2. Category filter
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    }).sort((a, b) => {
      // 3. Price sort
      if (sortOrder === "low-high") return a.price - b.price;
      if (sortOrder === "high-low") return b.price - a.price;
      return 0; // default order
    });
  }, [searchTerm, selectedCategory, sortOrder]);

  return (
    <div className="app-container">
      <h1>Product Catalog</h1>
      
      <div className="controls-section">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <Filter
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
        />
      </div>

      <ProductList products={filteredProducts} />
    </div>
  );
}