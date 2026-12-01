import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../redux/cartSlice";
import { AuthContext } from "../context/AuthContext";
import api from "../api/axios";
import "../styles/Cart.css";

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const [address, setAddress] = useState({
    fullName: "",
    street: "",
    city: "",
    country: "India",
  });

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    if (!address.fullName.trim() || !address.street.trim() || !address.city.trim()) {
      alert("Please enter your full name, street and city.");
      return;
    }

    try {
      await api.post("/orders", {
        items: cartItems.map((item) => ({
          productId: item._id,
          qty: item.quantity,
          price: item.price,
        })),
        totalAmount: total,
        address,
      });
      dispatch(clearCart());
      alert("Order placed successfully!");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Checkout failed. Please try again.");
    }
  };

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "100px 20px" }}>
        <h2>Your cart is empty</h2>
        <Link to="/shop" style={{ color: "#ff6600", fontWeight: 600 }}>
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1 style={{ marginBottom: "25px" }}>Your Cart</h1>

      {cartItems.map((item) => (
        <div
          key={item._id}
          className="cart-item"
        >
          <img
            className="cart-item-image"
            src={item.images?.[0] || "https://via.placeholder.com/80"}
            alt={item.name}
          />

          <div className="cart-item-details">
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
          </div>

          <div className="cart-item-quantity">
            <button onClick={() => dispatch(decreaseQuantity(item._id))}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => dispatch(increaseQuantity(item._id))}>+</button>
          </div>

          <p className="cart-item-subtotal">
            ₹{item.price * item.quantity}
          </p>

          <button
            className="cart-item-remove"
            onClick={() => dispatch(removeFromCart(item._id))}
          >
            Remove
          </button>
        </div>
      ))}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "30px",
          fontSize: "20px",
          fontWeight: 700,
        }}
      >
        <span>Total</span>
        <span>₹{total}</span>
      </div>

      <div style={{ display: "grid", gap: "12px", marginTop: "25px" }}>
        <h2>Delivery Address</h2>
        {[
          ["fullName", "Full name"],
          ["street", "Street address"],
          ["city", "City"],
          ["country", "Country"],
        ].map(([field, label]) => (
          <input
            key={field}
            name={field}
            value={address[field]}
            onChange={(event) =>
              setAddress((current) => ({ ...current, [field]: event.target.value }))
            }
            placeholder={label}
            required
            style={{ padding: "12px", border: "1px solid #ccc", borderRadius: "6px" }}
          />
        ))}
      </div>

      <button
        onClick={handleCheckout}
        style={{
          marginTop: "25px",
          width: "100%",
          padding: "14px",
          background: "#ff6600",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "17px",
          cursor: "pointer",
        }}
      >
        Proceed to Checkout
      </button>
    </div>
  );
};

export default Cart;
