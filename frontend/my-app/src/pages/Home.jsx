import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import api from "../api/axios";
import "../styles/Home.css";

const categories = [
  {
    name: "Mobiles",
    description: "Everyday tech, made simple",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",
  },
  {
    name: "Laptops",
    description: "Power your next big idea",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700",
  },
  {
    name: "Accessories",
    description: "Small details, big difference",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
  },
  {
    name: "Fashion",
    description: "Find a look that feels like you",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=700",
  },
];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/products");
        if (active) {
          setProducts(
            Array.isArray(data) ? data.slice(0, 4) : (data.products || []).slice(0, 4)
          );
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchProducts();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-eyebrow">A little something for every day</span>
          <h1>
            Find your next
            <span> favorite thing.</span>
          </h1>
          <p>Explore thoughtful finds across tech, accessories and style, all in one easy place.</p>
          <div className="hero-actions">
            <Link to="/shop" className="shop-btn">
              Explore the shop <span aria-hidden="true">→</span>
            </Link>
            <a href="#shop-categories" className="hero-secondary-link">
              Browse categories
            </a>
          </div>
          <div className="hero-note">
            <span className="hero-note-mark" aria-hidden="true">✦</span>
            <span>Discover something you’ll love</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=800"
            alt="A colorful collection of gifts and shopping finds"
          />
          <div className="hero-image-label">
            <span>Make room for</span>
            <strong>something new</strong>
          </div>
        </div>
      </section>

      <section className="categories" id="shop-categories">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">A world of good finds</span>
            <h2>Browse by category</h2>
          </div>
          <p>Start with what you’re looking for. Stay for what you discover.</p>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link
              className="category-card"
              key={category.name}
              to={`/shop?category=${encodeURIComponent(category.name)}`}
            >
              <div className="category-image">
                <img src={category.image} alt="" loading="lazy" />
                <span className="category-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="category-card-copy">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {!loading && products.length > 0 && (
        <section className="featured">
          <div className="section-heading featured-heading">
            <div>
              <span className="section-eyebrow">Picked for you</span>
              <h2>Featured finds</h2>
            </div>
            <Link to="/shop" className="view-all-link">
              View all products <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;