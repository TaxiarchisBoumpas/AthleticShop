import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import validation from "./loginvalidation";
import axios from "axios";

function Login() {
  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const handleInput = (event) => {
    setValues((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log("🟢 handleSubmit executed!"); 
  
    const validationErrors = validation(values);
    console.log("🟡 Validation errors:", validationErrors);
    setErrors(validationErrors);
  
    if (!validationErrors.email && !validationErrors.password) {
      try {
        console.log("🔵 Axios request about to be sent...");
        const res = await axios.post("http://localhost:8081/login", values, { withCredentials: true });
  
        console.log("🟢 API Response:", res.data);
  
        if (res.data.auth) {
          localStorage.setItem("token", res.data.token);
          console.log("🟢 Token received:", res.data.token);

          console.log("🟢 Token saved:", res.data.token);
          window.location.reload();
          console.log("🔄 Redirecting to Home...");
          navigate("/Home");
          console.log("✅ Redirected!");

        } else {
          setServerError("❌ Invalid email or password");
        }
      } catch (err) {
        console.error("🔴 API Error:", err.response ? err.response.data : err);
        setServerError("An error occurred. Please try again.");
      }
    } else {
      console.log("🚨 Validation failed, request will not be sent.");
    }
  };
  
  
  
  

  return (
    <div className="d-flex justify-content-center align-items-center bg-dark vh-100">
      <div
        className="bg-white p-3 rounded w-50 mx-auto"
        style={{ height: "400px", maxWidth: "600px" }}
      >
        <h2>Sign-In</h2>
        {serverError && <div className="alert alert-danger">{serverError}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email">
              <strong>Email</strong>
            </label>
            <input
              type="email"
              placeholder="Enter Email"
              name="email"
              onChange={handleInput}
              className="form-control rounded-0"
            />
            {errors.email && <span className="text-danger">{errors.email}</span>}
          </div>
          <div className="mb-3">
            <label htmlFor="password">
              <strong>Password</strong>
            </label>
            <input
              type="password"
              placeholder="Enter Password"
              name="password"
              onChange={handleInput}
              className="form-control rounded-0"
            />
            {errors.password && (
              <span className="text-danger">{errors.password}</span>
            )}
          </div>
          <button type="submit" className="btn btn-success w-100 rounded-0">
            Log in
          </button>
          <p>You are agree to our terms and policies</p>
          <Link
            to="/SignUp"
            className="btn btn-default border w-100 bg-light rounded-0 text-decoration-none"
          >
            Create Account
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Login;