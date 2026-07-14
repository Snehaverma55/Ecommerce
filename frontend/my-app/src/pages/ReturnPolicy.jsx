import React from "react";

const ReturnPolicy = () => {
  return (
    <>
      <style>{`
        .page{
          max-width:1000px;
          margin:50px auto;
          padding:30px;
          font-family:Poppins,sans-serif;
        }

        .card{
          background:#fff;
          padding:35px;
          border-radius:12px;
          box-shadow:0 8px 20px rgba(0,0,0,.08);
        }

        h1{
          color:#ff6600;
          text-align:center;
          margin-bottom:25px;
        }

        h2{
          color:#222;
          margin-top:25px;
          margin-bottom:10px;
        }

        p{
          color:#555;
          line-height:1.8;
          margin-bottom:15px;
        }

        ul{
          padding-left:20px;
        }

        li{
          margin-bottom:12px;
          color:#555;
        }

        .highlight{
          background:#fff7ec;
          border-left:5px solid #ff6600;
          padding:15px;
          margin:20px 0;
          border-radius:8px;
        }

        @media(max-width:768px){
          .page{
            padding:15px;
          }

          .card{
            padding:25px;
          }

          h1{
            font-size:2rem;
          }
        }
      `}</style>

      <div className="page">
        <div className="card">

          <h1>Return & Refund Policy</h1>

          <p>
            At BuyNest, customer satisfaction is our priority. If you are not
            completely satisfied with your purchase, you may request a return
            according to the policy below.
          </p>

          <div className="highlight">
            Eligible products can be returned within <strong>7 days</strong>
            from the date of delivery.
          </div>

          <h2>Return Conditions</h2>

          <ul>
            <li>Product must be unused and in its original condition.</li>
            <li>Original packaging should be intact.</li>
            <li>Invoice or proof of purchase is required.</li>
            <li>Accessories and manuals must be included.</li>
          </ul>

          <h2>Non-Returnable Products</h2>

          <ul>
            <li>Personal care items.</li>
            <li>Gift cards.</li>
            <li>Downloadable software.</li>
            <li>Customized or personalized products.</li>
          </ul>

          <h2>Refund Process</h2>

          <p>
            After your returned product is inspected and approved, the refund
            will be processed to your original payment method within
            <strong> 5–7 business days</strong>.
          </p>

          <h2>Damaged Products</h2>

          <p>
            If you receive a damaged or incorrect product, please contact our
            customer support within 48 hours of delivery with photos of the
            product and packaging.
          </p>

          <h2>Need Help?</h2>

          <p>
            📧 support@buynest.com
            <br />
            📞 +91 98765 43210
          </p>

        </div>
      </div>
    </>
  );
};

export default ReturnPolicy;