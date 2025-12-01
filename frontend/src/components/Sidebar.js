import React, { useState } from "react";
import { createPortal } from "react-dom";
import { FaTachometerAlt, FaFolderOpen, FaClipboardList, FaUser, FaCreditCard } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Dashboard.css";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [showSignOutModal, setShowSignOutModal] = useState(false);

  const handleSignOutClick = () => {
    setShowSignOutModal(true);
  };

  const confirmSignOut = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Error signing out:", error);
      alert("Failed to sign out. Please try again.");
    } finally {
      setShowSignOutModal(false);
    }
  };

  const cancelSignOut = () => {
    setShowSignOutModal(false);
  };

  const handleLogoClick = () => {
    navigate("/dashboard");
  };

  const menuItems = [
    { name: "Dashboard", icon: <FaTachometerAlt />, path: "/dashboard", external: false },
    {
      name: "Available Projects",
      icon: <FaFolderOpen />,
      path: "https://www.nextgenaiinx.com/open-project-s",
      external: true
    },
    {
      name: "My Projects",
      icon: <FaClipboardList />,
      path: "https://dashboard.scale.com/login?redirect_url=%2Fstudio%2Fannotate%3FstudioProjectId%3D6912dbb3810162f7560e33e8&clear=1",
      external: true
    },
    { name: "Profile", icon: <FaUser />, path: "/profile", external: false },
    { name: "Payments", icon: <FaCreditCard />, path: "/payments", external: false }
  ];

  return (
    <div className="sidebar">
      <div>
        <div className="logo-container" onClick={handleLogoClick}>
          <img src="/orvion-logo.png" alt="Orvion Logo" className="logo-image" />
          <h2 className="logo">Orvion Studio</h2>
        </div>
        <nav>
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.path}
              className={!item.external && location.pathname === item.path ? "active" : ""}
              target={item.external ? "_blank" : "_self"}
              rel={item.external ? "noopener noreferrer" : ""}
            >
              {item.icon}
              {item.name}
            </a>
          ))}
        </nav>
      </div>

      <button className="signout-btn" onClick={handleSignOutClick}>Sign Out</button>

      {showSignOutModal && createPortal(
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999
        }}>
          <div style={{
            backgroundColor: '#FFFFFF',
            padding: '24px',
            borderRadius: '12px',
            width: '90%',
            maxWidth: '400px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
            textAlign: 'center',
            position: 'relative',
            zIndex: 10000
          }}>
            <h3 style={{ margin: '0 0 16px 0', color: '#333' }}>Sign Out</h3>
            <p style={{ margin: '0 0 24px 0', color: '#666' }}>Are you sure you want to sign out?</p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button
                onClick={cancelSignOut}
                style={{
                  padding: '8px 20px',
                  borderRadius: '6px',
                  border: '1px solid #ddd',
                  background: 'white',
                  cursor: 'pointer',
                  fontSize: '14px',
                  color: '#666'
                }}
              >
                Cancel
              </button>
              <button
                onClick={confirmSignOut}
                style={{
                  padding: '8px 20px',
                  borderRadius: '6px',
                  border: 'none',
                  background: '#ff4d4f',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

    </div>
  );
}
