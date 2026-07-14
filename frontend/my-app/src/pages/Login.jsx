import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data } = await api.post("/auth/login", formData);
      const { token, ...user } = data;
      login(user, token);
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        *{
          box-sizing:border-box;
        }

        body{
          background:#f4f6f9;
        }

        .login-container{
          display:flex;
          justify-content:center;
          align-items:center;
          min-height:90vh;
          padding:20px;
        }

        .login-card{
          width:100%;
          max-width:420px;
          background:#fff;
          padding:35px;
          border-radius:12px;
          box-shadow:0 10px 25px rgba(0,0,0,.12);
        }

        .login-card h2{
          text-align:center;
          margin-bottom:25px;
          color:#ff6600;
        }

        .form-group{
          margin-bottom:18px;
        }

        label{
          display:block;
          margin-bottom:8px;
          font-weight:600;
        }

        input{
          width:100%;
          padding:12px;
          border:1px solid #ccc;
          border-radius:6px;
          font-size:16px;
        }

        input:focus{
          outline:none;
          border-color:#ff6600;
        }

        button{
          width:100%;
          padding:12px;
          border:none;
          border-radius:6px;
          background:#ff6600;
          color:white;
          font-size:17px;
          cursor:pointer;
          transition:.3s;
        }

        button:hover{
          background:#e65c00;
        }

        .bottom-text{
          margin-top:20px;
          text-align:center;
        }

        .bottom-text a{
          color:#ff6600;
          text-decoration:none;
          font-weight:600;
        }
      `}</style>

      <div className="login-container">
        <form className="login-card" onSubmit={handleSubmit}>
          <h2>Login</h2>

          {error && (
            <p style={{ color: "red", marginBottom: "15px", textAlign: "center" }}>
              {error}
            </p>
          )}

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          <div className="bottom-text">
            Don't have an account?
            <Link to="/register"> Register</Link>
          </div>
        </form>
      </div>
    </>
  );
};

export default Login;