import React from "react";

export default function Filter({
  categories,
  selectedCategory,
  setSelectedCategory,
  sortOrder,
  setSortOrder
}) {
  return (
    <div className="filter-controls">
      <div className="control-group">
        <label htmlFor="category">Category:</label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="control-group">
        <label htmlFor="sort">Price Sort:</label>
        <select
          id="sort"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="default">Default / No Sorting</option>
          <option value="low-high">Low → High</option>
          <option value="high-low">High → Low</option>
        </select>
      </div>
    </div>
  );
}