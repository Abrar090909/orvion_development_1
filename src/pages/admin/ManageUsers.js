import React from "react";
import AdminSidebar from "../../components/admin/AdminSidebar"; 
import "../../styles/admin/ManageUsers.css";

function ManageUsers() {
  const users = [
    {
      email: "myselfabrarr@gmail.com",
      role: "Admin",
      status: "Active",
      lastOnline: "1 hour ago",
    },
  ];

  return (
    <div className="admin-layout">
      {/* LEFT SIDEBAR */}
      <AdminSidebar />

      {/* RIGHT CONTENT */}
      <div className="admin-content">
        <h1 className="page-title">Manage Users</h1>

        {/* MAIN USERS TABLE */}
        <div className="table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last Online</th>
              </tr>
            </thead>

            <tbody>
              {users.map((u, idx) => (
                <tr key={idx}>
                  <td>{u.email}</td>
                  <td className="role">{u.role}</td>
                  <td className="status">{u.status}</td>
                  <td>{u.lastOnline}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* LABELING TEAM SECTION */}
        <div className="admin-section">
          <h2 className="subheading">Labeling Team</h2>

          <div className="admin-team-table">
            <div className="team-header">
              <span>Email</span>
              <span>Role</span>
              <span>Assigned Projects</span>
              <span>Last Online</span>
            </div>

            <div className="team-row">
              <span>myselfabrarr@gmail.com</span>
              <span>Admin</span>
              <span className="assign-link">+Assign project</span>
              <span>1 hour ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ManageUsers;
