import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import "../styles/Home.css";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();

        // If your backend returns { products: [...] }
        setProducts(data.products ? data.products.slice(0, 4) : data.slice(0, 4));
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to BuyNest</h1>

          <p>
            Discover the latest fashion, electronics, home essentials,
            and much more at unbeatable prices.
          </p>

          <Link to="/shop" className="shop-btn">
            Shop Now
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=800"
            alt="Shopping"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <h2>Shop by Category</h2>

        <div className="category-grid">
          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
              alt="Mobiles"
            />
            <h3>Mobiles</h3>
          </div>

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=500"
              alt="Laptops"
            />
            <h3>Laptops</h3>
          </div>

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
              alt="Accessories"
            />
            <h3>Accessories</h3>
          </div>

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500"
              alt="Fashion"
            />
            <h3>Fashion</h3>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured">
        <h2>Featured Products</h2>

        {loading ? (
          <h3>Loading products...</h3>
        ) : (
          <div className="product-grid">
            {products.length > 0 ? (
              products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))
            ) : (
              <h3>No Products Found</h3>
            )}
          </div>
        )}

        <div className="view-all">
          <Link to="/shop" className="shop-btn">
            View All Products
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;