import React from "react";
import Sidebar from "../components/Sidebar";
import "../styles/Projects.css";

function AvailableProjects() {
  return (
    <div className="projects-page">
      <Sidebar />
      <div className="projects-container">
        <div className="redirect-section">
          <h2 className="page-title">Available Projects</h2>
          <p className="page-subtitle">Browse all open projects on our main platform</p>

          <a
            href="https://www.nextgenaiinx.com/open-project-s"
            target="_blank"
            rel="noopener noreferrer"
            className="redirect-button"
          >
            View All Open Projects →
          </a>
        </div>
      </div>
    </div>
  );
}

export default AvailableProjects;
