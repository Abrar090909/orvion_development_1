import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Signup.css";
import { useAuth } from "../context/AuthContext";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase";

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
        <div className="auth-card">
          <h2 className="auth-title">Reset Password</h2>
          <p className="auth-subtitle">Enter your email to receive a reset link</p>

          <div style={{
            backgroundColor: 'rgba(251, 191, 36, 0.1)',
            border: '1px solid rgba(251, 191, 36, 0.3)',
            borderRadius: '8px',
            padding: '12px',
            marginBottom: '20px',
            fontSize: '0.9rem',
            color: '#b45309'
          }}>
            <strong>Note:</strong> If you don't see the email in your inbox, please check your <strong>Spam</strong> or <strong>Junk</strong> folder.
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
                color: 'var(--accent-primary)',
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              ← Back to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-subtitle">Login to your account</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={credentials.email}
            onChange={handleChange}
            required
          />

          <div className="password-field">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={credentials.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="role-selection">
            <label className="role-label">Select Your Role:</label>
            <div className="role-options">
              <label className="role-option">
                <input
                  type="radio"
                  name="role"
                  value="freelancer"
                  checked={credentials.role === "freelancer"}
                  onChange={handleChange}
                />
                Partner
              </label>
              <label className="role-option">
                <input
                  type="radio"
                  name="role"
                  value="admin"
                  checked={credentials.role === "admin"}
                  onChange={handleChange}
                />
                Client
              </label>
            </div>
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? <div className="loading-spinner"></div> : "Sign In"}
          </button>
        </form>

        <div className="auth-footer" style={{ marginTop: '15px' }}>
          <button
            onClick={() => setShowResetPassword(true)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--accent-primary)',
              cursor: 'pointer',
              fontSize: '0.9rem',
              textDecoration: 'underline'
            }}
          >
            Forgot Password?
          </button>
        </div>

        <p className="auth-footer">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>

        <Link to="/" className="back-link">← Back to Landing</Link>
      </div>
    </div>
  );
}

export default Login;
