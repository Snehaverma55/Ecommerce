import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import "../styles/ProductCard.css";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const isPreviewProduct = product._id.startsWith("demo-");
  const image =
    product.images && product.images.length > 0
      ? product.images[0]
      : "https://via.placeholder.com/300";

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(addToCart(product));
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`} className="product-link">
        <div className="product-image">
          <img src={image} alt={product.name} loading="lazy" />
        </div>

        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>

          <p className="product-description">
            {product.description?.length > 60
              ? `${product.description.substring(0, 60)}...`
              : product.description}
          </p>

          <h2 className="product-price">₹{product.price}</h2>

          <p
            className={
              product.stock > 0 ? "in-stock" : "out-of-stock"
            }
          >
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </p>
        </div>
      </Link>

      <button
        className="add-to-cart-btn"
        disabled={product.stock === 0 || isPreviewProduct}
        onClick={handleAddToCart}
      >
        {isPreviewProduct ? "Preview Only" : "Add to Cart"}
      </button>
    </div>
  );
};

export default ProductCard;
