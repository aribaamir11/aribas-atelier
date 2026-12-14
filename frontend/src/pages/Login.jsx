import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BrandLogo from "../components/BrandLogo";
import { loginUser } from "../api/auth";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmailError("");
    setPasswordError("");
    setMsg("");

    let valid = true;
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.trim()) {
      setEmailError("Email is required");
      valid = false;
    } else if (!emailPattern.test(email)) {
      setEmailError("Enter valid email");
      valid = false;
    }

    if (!password.trim()) {
      setPasswordError("Password is required");
      valid = false;
    } else if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      valid = false;
    }

    if (!valid) return;

    try {
      const res = await loginUser({ email, password });

      if (!res?.data?.token) {
        setMsg("Invalid response from server");
        return;
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setMsg("Signed in successfully.");

      setTimeout(() => {
        navigate("/");
      }, 800);
    } catch (err) {
      setMsg(err.response?.data?.message || "Login failed");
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
          <h2 className="mb-2 text-center">Sign In</h2>
          <p className="text-center text-muted-atelier small mb-4">
            Welcome back to Ariba&apos;s Atelier
          </p>

          {msg && <p className="text-center fw-semibold small mb-3 text-plum">{msg}</p>}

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
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="form-control atelier-input mb-1"
          />
          <p className="text-danger small">{passwordError}</p>

          <button type="submit" className="btn btn-atelier-primary w-100 mt-3">
            Sign In
          </button>

          <p className="mt-4 text-center small text-muted-atelier mb-0">
            Don&apos;t have an account?{" "}
            <Link to="/signup" className="fw-semibold text-plum">
              Create account
            </Link>
          </p>
        </form>
      </div>

      <Footer />
    </>
  );
}

export default Login;
