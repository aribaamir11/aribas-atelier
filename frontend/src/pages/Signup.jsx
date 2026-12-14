import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BrandLogo from "../components/BrandLogo";
import { signupUser } from "../api/auth";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNameError("");
    setEmailError("");
    setPasswordError("");
    setMsg("");

    let valid = true;
    if (name.trim() === "") {
      setNameError("Name is required");
      valid = false;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (email === "") {
      setEmailError("Email is required");
      valid = false;
    } else if (!emailPattern.test(email)) {
      setEmailError("Enter valid email");
      valid = false;
    }

    if (password === "") {
      setPasswordError("Password is required");
      valid = false;
    } else if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      valid = false;
    }

    if (!valid) return;

    try {
      const res = await signupUser({ name, email, password });
      setMsg(res.data.message);

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (err) {
      setMsg(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container px-3">
        <form id="loginForm" onSubmit={handleSubmit}>
          <div className="text-center mb-3">
            <BrandLogo compact />
          </div>
          <h2 className="mb-2 text-center">Create Account</h2>
          <p className="text-center text-muted-atelier small mb-4">
            Register for faster checkout and saved orders
          </p>

          {msg && <p className="text-center fw-semibold small mb-3 text-plum">{msg}</p>}

          <label className="small fw-semibold mb-1">Full Name</label>
          <input
            type="text"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-control atelier-input mb-1"
          />
          <p className="text-danger small">{nameError}</p>

          <label className="small fw-semibold mb-1">Email</label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="form-control atelier-input mb-1"
          />
          <p className="text-danger small">{emailError}</p>

          <label className="small fw-semibold mb-1">Password</label>
          <input
            type="password"
            placeholder="Minimum 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="form-control atelier-input mb-1"
          />
          <p className="text-danger small">{passwordError}</p>

          <button type="submit" className="btn btn-atelier-primary w-100 mt-3">
            Create Account
          </button>

          <p className="mt-4 text-center small text-muted-atelier mb-0">
            Already have an account?{" "}
            <Link to="/login" className="fw-semibold text-plum">
              Sign In
            </Link>
          </p>
        </form>
      </div>

      <Footer />
    </>
  );
}

export default Signup;
