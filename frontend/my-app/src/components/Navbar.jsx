import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { AuthContext } from "../context/AuthContext";
import "../styles/navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-brand">
        <Link to="/">
          <img
            src="/logo.png"
            alt="BuyNest Logo"
            className="navbar-logo"
          />
          <span>BuyNest</span>
        </Link>
      </div>

      {/* Search */}
      <div className="search-box">
        <input type="text" placeholder="Search products..." />
        <button>Search</button>
      </div>

      {/* Navigation */}
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/shop">Shop</Link></li>
        <li>
          <Link to="/cart">
            Cart{cartItems.length > 0 ? ` (${cartItems.length})` : ""}
          </Link>
        </li>
        <li><Link to="/about">About</Link></li>
      </ul>

      {/* Authentication */}
      <div className="nav-icons">
        {isAuthenticated ? (
          <>
            <span className="user-name">
              Welcome, {user?.name}
            </span>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/register" className="signup-btn">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
