import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Auth.css";
import { useAuth } from "../context/AuthContext";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase";
import authVideo from "../assets/auth-video-v2.mp4";
import logo from "../assets/orvion-logo.png";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
    role: "freelancer",
  });
  const [loading, setLoading] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await login(credentials.email, credentials.password);

      if (data.user) {
        alert("Logged in successfully!");
        // Check user role from Firebase data
        if (data.user.role === 'admin') {
          navigate("/admin/dashboard");
        } else {
          navigate("/dashboard");
        }
      } else {
        alert(data.msg || "Failed to login");
      }
    } catch (err) {
      alert(err.message);
    }

    setLoading(false);
  };

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    if (!resetEmail) {
      alert("Please enter your email address");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, resetEmail);
      alert("Password reset email sent! Please check your inbox and SPAM folder.");
      setShowResetPassword(false);
      setResetEmail("");
    } catch (error) {
      console.error("Password reset error:", error);
      alert(`Failed to send reset email: ${error.message}`);
    }
  };

  if (showResetPassword) {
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

          <div className="auth-form-container slide-in-left">
            <div className="auth-header">
              <div className="header-text-group">
                <h2 className="auth-title">Reset Password</h2>
                <p className="auth-subtitle">Enter your email to receive a reset link</p>
              </div>
            </div>

            <div style={{
              backgroundColor: 'rgba(251, 191, 36, 0.15)',
              border: '1px solid rgba(251, 191, 36, 0.4)',
              borderRadius: '10px',
              padding: '12px',
              marginBottom: '20px',
              fontSize: '0.85rem',
              color: '#fff',
              width: '100%',
              textAlign: 'center'
            }}>
              <strong>Note:</strong> Check your <strong>Spam</strong> or <strong>Junk</strong> folder if you don't see the email.
            </div>

            <form onSubmit={handlePasswordReset} className="auth-form">
              <input
                type="email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
              <button type="submit" className="auth-btn">
                Send Reset Link
              </button>
            </form>
            <div className="auth-footer">
              <button
                onClick={() => setShowResetPassword(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontWeight: '600'
                }}
              >
                ← Back to Login
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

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

        <div className="auth-form-container slide-in-left">
          <div className="auth-header">
            <div className="header-text-group">
              <h2 className="auth-title">Welcome Back!</h2>
              <p className="auth-subtitle">We missed you! Please enter your details.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your Email"
                value={credentials.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="password-field">
                <input
                  type="password"
                  name="password"
                  placeholder="Enter Password"
                  value={credentials.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="role-selection">
              <label className="role-label">Select Your Role:</label>
              <div
                className={`role-toggle-container ${credentials.role === "admin" ? "client-active" : ""}`}
                onClick={() => setCredentials({ ...credentials, role: credentials.role === "freelancer" ? "admin" : "freelancer" })}
              >
                <div className={`role-toggle-slider`}></div>
                <div
                  className={`role-toggle-option ${credentials.role === "freelancer" ? "active" : ""}`}
                  onClick={(e) => { e.stopPropagation(); setCredentials({ ...credentials, role: "freelancer" }); }}
                >
                  Partner
                </div>
                <div
                  className={`role-toggle-option ${credentials.role === "admin" ? "active" : ""}`}
                  onClick={(e) => { e.stopPropagation(); setCredentials({ ...credentials, role: "admin" }); }}
                >
                  Client
                </div>
              </div>
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? <div className="loading-spinner"></div> : "Sign In"}
            </button>
          </form>

          <div className="auth-footer" style={{ marginTop: '10px', display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: '0.85rem' }}>
            {/* Placeholder for "Remember me" if needed later */}
            <span></span>
            <button
              onClick={() => setShowResetPassword(true)}
              style={{
                background: 'none',
                border: 'none',
                color: '#fff',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: '600',
                padding: 0
              }}
            >
              Forgot Password?
            </button>
          </div>

          <p className="auth-footer" style={{ marginTop: '1.5rem' }}>
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
