import React, { useState } from "react";

const faqs = [
  {
    q: "How long does delivery take?",
    a: "Most orders are delivered within 3-7 business days, depending on your location.",
  },
  {
    q: "What payment methods are accepted?",
    a: "We accept cards, UPI, and net banking through Razorpay, as well as Cash on Delivery.",
  },
  {
    q: "Can I return a product?",
    a: "Yes, eligible products can be returned within 7 days of delivery. See our Return Policy page for details.",
  },
  {
    q: "How do I track my order?",
    a: "Once logged in, visit 'My Orders' to see the current status of every order you've placed.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div style={{ maxWidth: "800px", margin: "50px auto", padding: "0 20px" }}>
      <h1 style={{ color: "#ff6600", marginBottom: "30px", textAlign: "center" }}>
        Frequently Asked Questions
      </h1>

      {faqs.map((item, i) => (
        <div
          key={i}
          style={{
            border: "1px solid #eee",
            borderRadius: "10px",
            marginBottom: "14px",
            overflow: "hidden",
          }}
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            style={{
              width: "100%",
              textAlign: "left",
              padding: "16px 20px",
              background: "#fff",
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "16px",
            }}
          >
            {item.q}
          </button>

          {openIndex === i && (
            <div style={{ padding: "0 20px 16px", color: "#555", lineHeight: 1.7 }}>
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FAQ;
