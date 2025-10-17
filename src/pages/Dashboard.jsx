import React from 'react';
import "../styles/Dashboard.css";
import dkteLogo from "../assets/dkte-logo.png"; // put your logo in src/assets/

const Dashboard = () => {
  return (
    <div className="dashboard">
      {/* Top header bar */}
      <div className="top-header">
        <div className="left-section">
          <img src={dkteLogo} alt="DKTE Logo" className="logo" />
          <h3 className="college-name">
            DKTE’s Textile and Engineering Institute, Ichalkaranji
          </h3>
        </div>
        <h2 className="dashboard-title">College Club Management</h2>
      </div>

      {/* Dashboard cards */}
      <div className="cards">
        <div className="card">Members</div>
        <div className="card">Events</div>
        <div className="card">Tasks</div>
        <div className="card">Attendance</div>
      </div>
    </div>
  );
};

export default Dashboard;
