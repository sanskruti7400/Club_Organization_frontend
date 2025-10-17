import React, { useState } from "react";
import "../styles/Member.css";

const Members = () => {
  const clubsData = {
    "Science Club": [
      { id: 1, name: "Alice", position: "President", linkedin: "#", photo: "/assets/girlimage.png" },
      { id: 2, name: "Bob", position: "Vice President", linkedin: "#", photo: "/assets/girlimage.png" },
      { id: 3, name: "Cara", position: "Secretary", linkedin: "#", photo: "/assets/girlimage.png" },
      { id: 4, name: "Daisy", position: "Social Media Lead", linkedin: "#", photo: "/assets/girlimage.png" },
      { id: 5, name: "Ella", position: "Treasurer", linkedin: "#", photo: "/assets/girlimage.png" },
      { id: 6, name: "Fiona", position: "Technical Lead", linkedin: "#", photo: "/assets/girlimage.png" },
      { id: 7, name: "Grace", position: "Data Manager", linkedin: "#", photo: "/assets/girlimage.png" },
      { id: 8, name: "Hannah", position: "Volunteer Lead", linkedin: "#", photo: "/assets/girlimage.png" },
    ],
    "Art Club": [
      { id: 9, name: "Isha", position: "President", linkedin: "#", photo: "/assets/girlimage.png" },
      { id: 10, name: "Jiya", position: "Vice President", linkedin: "#", photo: "/assets/girlimage.png" },
      { id: 11, name: "Kriti", position: "Secretary", linkedin: "#", photo: "/assets/girlimage.png" },
      { id: 12, name: "Lara", position: "Treasurer", linkedin: "#", photo: "/assets/girlimage.png" },
    ],
    "Sports Club": [
      { id: 13, name: "Mia", position: "Captain", linkedin: "#", photo: "/assets/girlimage.png" },
      { id: 14, name: "Nina", position: "Vice Captain", linkedin: "#", photo: "/assets/girlimage.png" },
    ],
  };

  const [selectedClub, setSelectedClub] = useState("Science Club");
  const clubs = Object.keys(clubsData);
  const members = clubsData[selectedClub];

  return (
    <div className="members-page">
      <div className="sidebar">
        <h3>Clubs</h3>
        {clubs.map((club) => (
          <button
            key={club}
            className={`club-btn ${selectedClub === club ? "active" : ""}`}
            onClick={() => setSelectedClub(club)}
          >
            {club}
          </button>
        ))}
      </div>

      <div className="members-content">
        <h2>{selectedClub} Members</h2>
        <div className="members-grid">
          {members.map((m) => (
            <div key={m.id} className="member-card">
              <img src={m.photo} alt={m.name} className="member-photo" />
              <h4>{m.name}</h4>
              <p className="position">{m.position}</p>
              <a href={m.linkedin} target="_blank" rel="noreferrer" className="linkedin-link">
                LinkedIn Profile
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Members;
