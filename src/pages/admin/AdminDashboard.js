import React from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";
import "../../styles/admin/AdminDashboard.css";

function AdminDashboard() {
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-content">
        <h1 className="admin-title">Admin Dashboard</h1>

        <div className="admin-grid">
          <div className="admin-card">Total Vendors</div>
          <div className="admin-card">Active Projects</div>
          <div className="admin-card">Pending Approvals</div>
          <div className="admin-card">Revenue Overview</div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
