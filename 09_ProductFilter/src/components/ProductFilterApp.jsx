import React, { useState } from "react";

const initialProducts = [
  { id: 1, name: "Laptop", category: "Electronics", price: 75000 },
  { id: 2, name: "T-Shirt", category: "Fashion", price: 800 },
  { id: 3, name: "Mobile", category: "Electronics", price: 25000 },
  { id: 4, name: "Shoes", category: "Fashion", price: 3000 },
  { id: 5, name: "Watch", category: "Accessories", price: 5000 },
];

export default function ProductFilterApp() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // Extract unique categories dynamically
  const categories = ["All", ...new Set(initialProducts.map((p) => p.category))];

  // Combine all filter conditions
  const filteredProducts = initialProducts.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase().trim());

    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    const matchesMinPrice =
      minPrice === "" || product.price >= Number(minPrice);

    const matchesMaxPrice =
      maxPrice === "" || product.price <= Number(maxPrice);

    return matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice;
  });

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setMinPrice("");
    setMaxPrice("");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif", maxWidth: "600px", margin: "auto" }}>
      <h2>Product Filter</h2>

      {/* Filter Controls */}
      <div style={{ display: "grid", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search by product name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "8px" }}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{ padding: "8px" }}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <div style={{ display: "flex", gap: "10px" }}>
          <input
            type="number"
            placeholder="Min Price (₹)"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            style={{ padding: "8px", flex: 1 }}
          />
          <input
            type="number"
            placeholder="Max Price (₹)"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            style={{ padding: "8px", flex: 1 }}
          />
        </div>

        <button
          onClick={handleClearFilters}
          style={{ padding: "8px", cursor: "pointer", backgroundColor: "#f44336", color: "white", border: "none" }}
        >
          Clear Filters
        </button>
      </div>

      {/* Product List */}
      <p>Showing {filteredProducts.length} of {initialProducts.length} products</p>

      {filteredProducts.length === 0 ? (
        <p style={{ color: "gray" }}>No matching products found.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {filteredProducts.map((product) => (
            <li
              key={product.id}
              style={{
                border: "1px solid #ddd",
                padding: "12px",
                marginBottom: "8px",
                borderRadius: "4px",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <div>
                <strong>{product.name}</strong> <br />
                <small style={{ color: "#555" }}>{product.category}</small>
              </div>
              <div style={{ fontWeight: "bold" }}>
                ₹{product.price.toLocaleString("en-IN")}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
