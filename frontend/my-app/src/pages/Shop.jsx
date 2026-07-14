import React, { useEffect, useState } from "react";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get("/products");
        setProducts(Array.isArray(data) ? data : data.products || []);
      } catch (err) {
        setError("Could not load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = [
    "All",
    ...Array.from(new Set(products.map((p) => p.category))).filter(Boolean),
  ];

  const visibleProducts =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 20px" }}>
      <h1 style={{ marginBottom: "25px" }}>Shop All Products</h1>

      {categories.length > 1 && (
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "30px" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              style={{
                padding: "8px 18px",
                borderRadius: "20px",
                border: cat === category ? "2px solid #ff6600" : "1px solid #ddd",
                background: cat === category ? "#fff7ec" : "#fff",
                color: cat === category ? "#ff6600" : "#333",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {loading && <h3>Loading products...</h3>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "25px",
          }}
        >
          {visibleProducts.length > 0 ? (
            visibleProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <h3>No products found.</h3>
          )}
        </div>
      )}
    </div>
  );
};

export default Shop;
