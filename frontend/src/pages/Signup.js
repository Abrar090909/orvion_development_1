import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import "../styles/Auth.css";
import { useAuth } from "../context/AuthContext";
import authVideo from "../assets/auth-video-v2.mp4";
import logo from "../assets/orvion-logo.png";

function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "freelancer", // default to freelancer
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate strong password: min 8 chars, 1 upper, 1 lower, 1 number, 1 special
    const pwd = formData.password || "";
    const strongPwdRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
    if (!strongPwdRegex.test(pwd)) {
      setPasswordError("Password must be at least 8 characters and include uppercase, lowercase, number and special character.");
      setLoading(false);
      return;
    }
    setPasswordError("");

    try {
      const data = await signup(formData.name, formData.email, formData.password, formData.role);

      if (data.user) {
        alert("Account created successfully!");
        navigate("/login");
      } else {
        alert(data.msg || "Failed to create account");
      }
    } catch (err) {
      alert(err.message);
    }

    setLoading(false);
  };

  return (
    <div className="auth-container">
      {/* Background Video */}
      <div className="auth-visual">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="auth-video-bg"
        >
          <source src={authVideo} type="video/mp4" />
        </video>
        <div className="auth-video-overlay"></div>
      </div>

      {/* Fixed Back to Landing Link */}
      <Link to="/" className="back-to-landing-fixed">
        ← Back to landing
      </Link>

      <div className="auth-card">
        <div className="logo-container">
          <img src={logo} alt="Orvion Logo" className="header-logo" />
          <span className="logo-text">Orvion Studio</span>
        </div>

        <div className="auth-form-container slide-in-right">
          <div className="auth-header">
            <div className="header-text-group">
              <h1 className="auth-title">Create Account</h1>
              <p className="auth-subtitle">Access your tasks and projects.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  aria-describedby="passwordHelp"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FiEyeOff aria-hidden /> : <FiEye aria-hidden />}
                </button>
              </div>
            </div>
            {passwordError && <p id="passwordHelp" className="field-error">{passwordError}</p>}

            <div className="role-selection">
              <label className="role-label">Select Your Role:</label>
              <div
                className={`role-toggle-container ${formData.role === "admin" ? "client-active" : ""}`}
                onClick={() => setFormData({ ...formData, role: formData.role === "freelancer" ? "admin" : "freelancer" })}
              >
                <div className={`role-toggle-slider`}></div>
                <div
                  className={`role-toggle-option ${formData.role === "freelancer" ? "active" : ""}`}
                  onClick={(e) => { e.stopPropagation(); setFormData({ ...formData, role: "freelancer" }); }}
                >
                  Partner
                </div>
                <div
                  className={`role-toggle-option ${formData.role === "admin" ? "active" : ""}`}
                  onClick={(e) => { e.stopPropagation(); setFormData({ ...formData, role: "admin" }); }}
                >
                  Client
                </div>
              </div>
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? <div className="loading-spinner"></div> : "Sign Up"}
            </button>
          </form>

          <p className="auth-footer" style={{ marginTop: '1.5rem' }}>
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
