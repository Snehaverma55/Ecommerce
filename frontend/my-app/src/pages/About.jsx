import React from "react";

const About = () => {
  return (
    <>
      <style>{`
        .about-container {
          max-width: 1200px;
          margin: 50px auto;
          padding: 20px;
          font-family: 'Poppins', sans-serif;
        }

        .about-hero {
          background: linear-gradient(135deg, #0f172a, #1e3a8a);
          color: white;
          text-align: center;
          padding: 80px 20px;
          border-radius: 15px;
          margin-bottom: 50px;
        }

        .about-hero h1 {
          font-size: 3rem;
          margin-bottom: 15px;
        }

        .about-hero p {
          font-size: 18px;
          max-width: 750px;
          margin: auto;
          line-height: 1.8;
          color: #e2e8f0;
        }

        .about-section {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
          gap: 35px;
          margin-top: 40px;
        }

        .about-card {
          background: #fff;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
          transition: 0.3s ease;
        }

        .about-card:hover {
          transform: translateY(-8px);
        }

        .about-card h2 {
          color: #ff6600;
          margin-bottom: 15px;
        }

        .about-card p {
          color: #555;
          line-height: 1.8;
        }

        .stats {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 25px;
          margin: 60px 0;
        }

        .stat-card {
          background: #ff6600;
          color: white;
          padding: 25px;
          width: 220px;
          text-align: center;
          border-radius: 12px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.15);
        }

        .stat-card h2 {
          font-size: 2.2rem;
          margin-bottom: 10px;
        }

        .team-section {
          text-align: center;
          margin-top: 60px;
        }

        .team-section h2 {
          margin-bottom: 40px;
          color: #222;
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 25px;
        }

        .team-card {
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.08);
          transition: 0.3s;
        }

        .team-card:hover {
          transform: translateY(-8px);
        }

        .team-card img {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          object-fit: cover;
          margin-bottom: 15px;
        }

        .team-card h3 {
          margin-bottom: 5px;
        }

        .team-card p {
          color: #666;
        }

        @media(max-width:768px){
          .about-hero h1{
            font-size:2.2rem;
          }

          .about-hero p{
            font-size:16px;
          }

          .stats{
            flex-direction:column;
            align-items:center;
          }
        }
      `}</style>

      <div className="about-container">
        {/* Hero */}
        <div className="about-hero">
          <h1>About BuyNest</h1>
          <p>
            BuyNest is your trusted online shopping destination offering
            electronics, fashion, home essentials, accessories, and much more.
            We focus on delivering premium quality products at affordable prices
            with fast delivery and excellent customer support.
          </p>
        </div>

        {/* About Cards */}
        <div className="about-section">
          <div className="about-card">
            <h2>🎯 Our Mission</h2>
            <p>
              Our mission is to make online shopping simple, secure, and
              enjoyable by offering quality products, competitive prices, and
              exceptional customer service.
            </p>
          </div>

          <div className="about-card">
            <h2>🚀 Our Vision</h2>
            <p>
              We aim to become India's most trusted eCommerce platform by
              continuously innovating and providing a seamless shopping
              experience.
            </p>
          </div>

          <div className="about-card">
            <h2>💖 Why Choose Us?</h2>
            <p>
              ✔ Premium Products <br />
              ✔ Fast Delivery <br />
              ✔ Secure Payments <br />
              ✔ Easy Returns <br />
              ✔ 24×7 Customer Support
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="stats">
          <div className="stat-card">
            <h2>10K+</h2>
            <p>Happy Customers</p>
          </div>

          <div className="stat-card">
            <h2>5K+</h2>
            <p>Products</p>
          </div>

          <div className="stat-card">
            <h2>250+</h2>
            <p>Brands</p>
          </div>

          <div className="stat-card">
            <h2>99%</h2>
            <p>Customer Satisfaction</p>
          </div>
        </div>

        {/* Team */}
        <div className="team-section">
          <h2>Meet Our Team</h2>

          <div className="team-grid">
            <div className="team-card">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="Founder"
              />
              <h3>Sneha Verma</h3>
              <p>Founder & CEO</p>
            </div>

            <div className="team-card">
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="Developer"
              />
              <h3>Rahul Sharma</h3>
              <p>Lead Developer</p>
            </div>

            <div className="team-card">
              <img
                src="https://randomuser.me/api/portraits/women/68.jpg"
                alt="Marketing"
              />
              <h3>Priya Singh</h3>
              <p>Marketing Head</p>
            </div>

            <div className="team-card">
              <img
                src="https://randomuser.me/api/portraits/men/75.jpg"
                alt="Support"
              />
              <h3>Amit Kumar</h3>
              <p>Customer Support</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;