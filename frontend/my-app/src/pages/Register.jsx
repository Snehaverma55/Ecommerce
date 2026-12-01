import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setError("");
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.name === "email" ? e.target.value.trimStart() : e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.name.trim().length < 2) {
      setError("Please enter a name with at least 2 characters.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });
      if (!data.token || !data._id) {
        throw new Error("The server returned an invalid registration response.");
      }
      const { token, ...user } = data;
      login(user, token);
      navigate("/");
    } catch (err) {
      const serverMessage = err.response?.data?.message;
      if (
        err.code === "ERR_NETWORK" ||
        (!err.response && err.isAxiosError) ||
        (err.response?.status >= 500 && !serverMessage)
      ) {
        setError("The registration server is unavailable. Check that the backend and MongoDB are running, then try again.");
      } else {
        setError(serverMessage || err.message || "Registration failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .register-container{
          display:flex;
          justify-content:center;
          align-items:center;
          min-height:90vh;
          padding:20px;
        }

        .register-card{
          width:100%;
          max-width:450px;
          background:#fff;
          padding:35px;
          border-radius:12px;
          box-shadow:0 10px 25px rgba(0,0,0,.12);
        }

        .register-card h2{
          text-align:center;
          margin-bottom:25px;
          color:#ff6600;
        }

        .form-group{
          margin-bottom:18px;
        }

        .register-card label{
          display:block;
          margin-bottom:8px;
          font-weight:600;
        }

        .register-card input{
          width:100%;
          padding:12px;
          border:1px solid #ccc;
          border-radius:6px;
          font-size:16px;
        }

        .register-card input:focus{
          outline:none;
          border-color:#ff6600;
        }

        .register-card button{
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

        .register-card button:hover:not(:disabled){
          background:#e65c00;
        }

        .register-card button:disabled{
          cursor:wait;
          opacity:.7;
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

      <div className="register-container">
        <form className="register-card" onSubmit={handleSubmit}>
          <h2>Create Account</h2>

          {error && (
          <p role="alert" style={{ color: "red", marginBottom: "15px", textAlign: "center" }}>
              {error}
            </p>
          )}

          <div className="form-group">
            <label>Name</label>

            <input
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Enter Name"
              value={formData.name}
              onChange={handleChange}
              minLength={2}
              maxLength={60}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              name="email"
              autoComplete="email"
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
              autoComplete="new-password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              minLength={6}
              maxLength={128}
              required
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>

            <input
              type="password"
              name="confirmPassword"
              autoComplete="new-password"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              minLength={6}
              maxLength={128}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>

          <div className="bottom-text">
            Already have an account?
            <Link to="/login"> Login</Link>
          </div>
        </form>
      </div>
    </>
  );
};

export default Register;