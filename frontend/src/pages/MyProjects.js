import React from "react";
import Sidebar from "../components/Sidebar";
import "../styles/Projects.css";

function MyProjects() {
  return (
    <div className="projects-page">
      <Sidebar />
      <div className="projects-container">
        <div className="redirect-section">
          <h2 className="page-title">My Projects</h2>
          <p className="page-subtitle">Access your assigned projects on Scale Dashboard</p>

          <a
            href="https://dashboard.scale.com/login?redirect_url=%2Fstudio%2Fannotate%3FstudioProjectId%3D6912dbb3810162f7560e33e8&clear=1"
            target="_blank"
            rel="noopener noreferrer"
            className="redirect-button"
          >
            Go to Scale Dashboard →
          </a>
        </div>
      </div>
    </div>
  );
}

export default MyProjects;
