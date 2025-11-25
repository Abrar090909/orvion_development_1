import React from "react";
import { Link } from "react-router-dom";
import "../../styles/admin/AdminSidebar.css";

function AdminSidebar() {
  return (
    <div className="admin-sidebar">
      <h2>Orvion Admin</h2>

      <nav className="admin-nav">
        <Link to="/admin/dashboard">Dashboard</Link>
        <Link to="/admin/users">Manage Users</Link>
        <Link to="/admin/projects">Manage Projects</Link>
      </nav>
    </div>
  );
}

export default AdminSidebar;
