import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import api from "../api/axios";
import demoProducts from "../data/demoProducts";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const isPreviewProduct = product?._id.startsWith("demo-");

  useEffect(() => {
    const previewProduct =
      process.env.NODE_ENV === "development"
        ? demoProducts.find((item) => item._id === id)
        : null;
    if (previewProduct) {
      setProduct(previewProduct);
      setLoading(false);
      return;
    }

    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);

        setProduct(data.product || data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  if (!product)
    return <h2 style={{ textAlign: "center" }}>Product Not Found</h2>;

  return (
    <>
      <style>{`
        .product-detail{
          max-width:1200px;
          width:100%;
          margin:50px auto;
          padding:20px;
        }

        .product-container{
          display:flex;
          gap:50px;
          flex-wrap:wrap;
          background:white;
          padding:30px;
          border-radius:12px;
          box-shadow:0 5px 20px rgba(0,0,0,.1);
        }

        .product-image{
          flex:1;
          min-width:0;
        }

        .product-image img{
          width:100%;
          border-radius:10px;
        }

        .product-info{
          flex:1;
          min-width:0;
        }

        .product-info h1{
          margin-bottom:15px;
          color:#222;
        }

        .price{
          color:#ff6600;
          font-size:30px;
          font-weight:bold;
          margin:15px 0;
        }

        .category{
          color:#666;
          margin-bottom:15px;
        }

        .description{
          line-height:1.8;
          color:#555;
          margin-bottom:25px;
        }

        .stock{
          font-weight:bold;
          margin-bottom:20px;
        }

        .in-stock{
          color:green;
        }

        .out-stock{
          color:red;
        }

        .quantity{
          display:flex;
          align-items:center;
          gap:15px;
          margin-bottom:25px;
        }

        .quantity button{
          width:35px;
          height:35px;
          border:none;
          background:#ff6600;
          color:white;
          font-size:20px;
          cursor:pointer;
          border-radius:5px;
        }

        .quantity span{
          font-size:20px;
          font-weight:bold;
        }

        .buttons{
          display:flex;
          gap:20px;
          flex-wrap:wrap;
        }

        .cart-btn,
        .buy-btn{
          padding:14px 30px;
          border:none;
          border-radius:8px;
          cursor:pointer;
          color:white;
          font-size:16px;
          transition:.3s;
        }

        .cart-btn{
          background:#ff6600;
        }

        .cart-btn:hover{
          background:#e65c00;
        }

        .buy-btn{
          background:#222;
        }

        .buy-btn:hover{
          background:#000;
        }

        @media(max-width:768px){
          .product-detail{
            margin:24px auto;
          }

          .product-container{
            flex-direction:column;
            gap:24px;
          }

          .buttons{
            flex-direction:column;
          }

          .cart-btn,
          .buy-btn{
            width:100%;
          }
        }

        @media(max-width:480px){
          .product-detail{
            padding:12px;
          }

          .product-container{
            padding:18px;
          }
        }
      `}</style>

      <div className="product-detail">
        <div className="product-container">

          <div className="product-image">
            <img
              src={
                product.images && product.images.length > 0
                  ? product.images[0]
                  : "https://via.placeholder.com/300"
              }
              alt={product.name}
            />
          </div>

          <div className="product-info">

            <h1>{product.name}</h1>

            <div className="price">
              ₹{product.price}
            </div>

            <div className="category">
              <strong>Category:</strong> {product.category}
            </div>

            <div className="description">
              {product.description}
            </div>

            <div className="stock">
              {product.stock > 0 ? (
                <span className="in-stock">
                  In Stock ({product.stock} available)
                </span>
              ) : (
                <span className="out-stock">
                  Out of Stock
                </span>
              )}
            </div>

            {isPreviewProduct && (
              <p style={{ marginBottom: "18px", color: "#79522a" }}>
                Sample product preview. Live purchasing is unavailable until the store is connected.
              </p>
            )}

            <div className="quantity">

              <button
                onClick={() =>
                  quantity > 1 &&
                  setQuantity(quantity - 1)
                }
              >
                -
              </button>

              <span>{quantity}</span>

              <button
                onClick={() =>
                  quantity < product.stock &&
                  setQuantity(quantity + 1)
                }
              >
                +
              </button>

            </div>

            <div className="buttons">

              <button
                className="cart-btn"
                disabled={product.stock === 0 || isPreviewProduct}
                onClick={() => {
                  for (let i = 0; i < quantity; i++) {
                    dispatch(addToCart(product));
                  }
                }}
              >
                {isPreviewProduct ? "Preview Only" : "Add To Cart"}
              </button>

              <button
                className="buy-btn"
                disabled={product.stock === 0 || isPreviewProduct}
                onClick={() => {
                  for (let i = 0; i < quantity; i++) {
                    dispatch(addToCart(product));
                  }
                  navigate("/cart");
                }}
              >
                {isPreviewProduct ? "Preview Only" : "Buy Now"}
              </button>

            </div>

          </div>

        </div>
      </div>
    </>
  );
};

export default ProductDetail;