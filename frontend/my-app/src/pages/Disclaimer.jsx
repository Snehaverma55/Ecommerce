import React from "react";

const Disclaimer = () => {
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
          margin-bottom:25px;
          text-align:center;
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
          margin-bottom:10px;
          color:#555;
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
          <h1>Disclaimer</h1>

          <p>
            Welcome to BuyNest. By accessing and using this website, you
            acknowledge and agree to the terms outlined in this disclaimer.
          </p>

          <h2>Product Information</h2>

          <p>
            We strive to ensure that all product descriptions, pricing,
            specifications, and images are accurate. However, errors may occur,
            and BuyNest reserves the right to correct them at any time without
            prior notice.
          </p>

          <h2>Availability</h2>

          <p>
            Product availability may change without notice. We reserve the right
            to discontinue any product at our discretion.
          </p>

          <h2>Third-Party Links</h2>

          <p>
            Our website may contain links to third-party websites. BuyNest is
            not responsible for the content, policies, or practices of these
            external websites.
          </p>

          <h2>Limitation of Liability</h2>

          <ul>
            <li>Delivery delays caused by courier partners.</li>
            <li>Temporary website downtime.</li>
            <li>Typographical errors.</li>
            <li>Indirect losses arising from the use of this website.</li>
          </ul>

          <h2>Changes</h2>

          <p>
            BuyNest reserves the right to update this disclaimer at any time.
            Continued use of the website constitutes acceptance of the revised
            terms.
          </p>
        </div>
      </div>
    </>
  );
};

export default Disclaimer;