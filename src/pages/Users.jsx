import React from "react";
import "../styles/Users.css";

const admins = [
  { id: 1, name: "Sanskruti Kadam", email: "sanskruti@example.com", photo: "/assets/girlimage.png" },
  { id: 2, name: "Rama Kamble",    email: "rama@example.com",     photo: "/assets/girlimage.png" },
  { id: 3, name: "Deeksha Kamle",  email: "deeksha@example.com",  photo: "/assets/girlimage.png" },
  { id: 4, name: "Radhika Jamdar", email: "radhika@example.com",  photo: "/assets/girlimage.png" },
];

const Users = () => {
  return (
    <div className="users-page">
      <h2>Site Administrators</h2>
      <p className="subtitle">Only admins who manage this College Club Management portal</p>

      <div className="admins-grid">
        {admins.map((a) => (
          <div key={a.id} className="admin-card">
            <img src={a.photo} alt={a.name} className="admin-photo" />
            <h3>{a.name}</h3>
            <p className="role">Admin</p>
            <a href={`mailto:${a.email}`} className="admin-email">{a.email}</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;
