import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import demoProducts from "../data/demoProducts";
import "../styles/Shop.css";

const interleaveByCategory = (items) => {
  const grouped = new Map();
  items.forEach((product) => {
    const categoryName = product.category || "Other";
    if (!grouped.has(categoryName)) grouped.set(categoryName, []);
    grouped.get(categoryName).push(product);
  });

  const remaining = Array.from(grouped, ([name, products], order) => ({
    name,
    products,
    order,
  }));
  const arranged = [];
  let previousCategory = null;

  while (remaining.length > 0) {
    remaining.sort(
      (left, right) =>
        right.products.length - left.products.length || left.order - right.order
    );
    const nextIndex =
      remaining[0].name === previousCategory && remaining.length > 1 ? 1 : 0;
    const [next] = remaining.splice(nextIndex, 1);
    arranged.push(next.products.shift());
    previousCategory = next.name;
    if (next.products.length > 0) remaining.push(next);
  }

  return arranged;
};

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [usingDemoProducts, setUsingDemoProducts] = useState(false);
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const search = (searchParams.get("search") || "").toLowerCase();

  useEffect(() => {
    setCategory(searchParams.get("category") || "All");
  }, [searchParams]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get("/products");
        const loadedProducts = Array.isArray(data)
          ? data
          : Array.isArray(data?.products)
            ? data.products
            : [];
        if (process.env.NODE_ENV === "development" && loadedProducts.length === 0) {
          setProducts(demoProducts);
          setUsingDemoProducts(true);
        } else {
          setProducts(loadedProducts);
        }
      } catch {
        if (process.env.NODE_ENV === "development") {
          setProducts(demoProducts);
          setUsingDemoProducts(true);
        } else {
          setError("Could not load products. Please try again later.");
        }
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

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesSearch =
        !search ||
        product.name?.toLowerCase().includes(search) ||
        product.description?.toLowerCase().includes(search);
      return matchesCategory && matchesSearch;
    });

    return category === "All" ? interleaveByCategory(filtered) : filtered;
  }, [products, category, search]);

  return (
    <div className="shop-page">
      <header className="shop-heading">
        <div>
          <span className="shop-eyebrow">Find something you'll love</span>
          <h1>Shop all products</h1>
          <p>Browse a little, discover a lot.</p>
        </div>
        {!loading && !error && (
          <div className="shop-product-count">
            <strong>{visibleProducts.length}</strong>
            <span>{visibleProducts.length === 1 ? "product" : "products"}</span>
          </div>
        )}
      </header>

      {usingDemoProducts && (
        <p className="shop-preview-note">
          Preview catalog — these sample products are not live inventory.
        </p>
      )}

      {categories.length > 1 && (
        <div className="shop-filters" aria-label="Filter products by category">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              type="button"
              className={`shop-filter${cat === category ? " is-active" : ""}`}
              aria-pressed={cat === category}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {loading && <p className="shop-status">Loading products...</p>}
      {error && <p className="shop-status shop-error" role="alert">{error}</p>}

      {!loading && !error && (
        <div className="shop-product-grid">
          {visibleProducts.length > 0 ? (
            visibleProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <p className="shop-status">No products match your search.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Shop;
