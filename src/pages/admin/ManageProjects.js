import React from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";
import "../../styles/admin/ManageProjects.css";

function ManageProjects() {
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-content">
        <h1 className="admin-title">Manage Projects</h1>

        <div className="admin-project-list">
          <div className="admin-project-card">
            <h3>E-commerce Website</h3>
            <p>Assigned to: Abrar Ahmed</p>
            <p>Status: In Progress</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ManageProjects;
