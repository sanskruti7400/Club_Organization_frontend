import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <ul>
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/members">Members</Link></li>
        <li><Link to="/events">Events</Link></li>
        <li><Link to="/attendance">Attendance</Link></li>
        <li><Link to="/tasks">Tasks</Link></li>
        <li><Link to="/feedback">Feedback</Link></li>
        <li><Link to="/clubs">Clubs</Link></li>
        <li><Link to="/users">Users</Link></li>
      </ul>
    </aside>
  );
};

export default Sidebar;
