import React, { useContext } from "react";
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

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      navigate("/login");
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
        address: {
          fullName: "Add your details at checkout",
          street: "N/A",
          city: "N/A",
          country: "India",
        },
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
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 20px" }}>
      <h1 style={{ marginBottom: "25px" }}>Your Cart</h1>

      {cartItems.map((item) => (
        <div
          key={item._id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            padding: "15px 0",
            borderBottom: "1px solid #eee",
          }}
        >
          <img
            src={item.images?.[0] || "https://via.placeholder.com/80"}
            alt={item.name}
            style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "8px" }}
          />

          <div style={{ flex: 1 }}>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button onClick={() => dispatch(decreaseQuantity(item._id))}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => dispatch(increaseQuantity(item._id))}>+</button>
          </div>

          <p style={{ width: "90px", textAlign: "right", fontWeight: 600 }}>
            ₹{item.price * item.quantity}
          </p>

          <button
            onClick={() => dispatch(removeFromCart(item._id))}
            style={{
              background: "none",
              border: "none",
              color: "red",
              cursor: "pointer",
              fontWeight: 600,
            }}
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
