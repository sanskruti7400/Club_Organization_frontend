import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Clubs.css";

// Sample clubs data
const clubsData = [
  {
    id: 1,
    name: "Science Club",
    logo: "/assets/science.png",
    instagram: "https://instagram.com/scienceclub",
    about: "The Science Club promotes scientific knowledge through workshops, experiments and events."
  },
  {
    id: 2,
    name: "Art Club",
    logo: "/assets/art.png",
    instagram: "https://instagram.com/artclub",
    about: "The Art Club encourages creative expression in drawing, painting, and sculpture."
  },
  {
    id: 3,
    name: "Sports Club",
    logo: "/assets/sports.png",
    instagram: "https://instagram.com/sportsclub",
    about: "The Sports Club organizes inter-college tournaments and training sessions for all students."
  },
];

const Clubs = () => {
  const navigate = useNavigate();

  const goToMembers = (clubName) => {
    navigate("/members", { state: { clubName } });
  };

  return (
    <div className="clubs-page">
      <h2>🏛️ Our Clubs</h2>
      <div className="clubs-grid">
        {clubsData.map((club) => (
          <div key={club.id} className="club-card">
            <img
              src={club.logo}
              alt={club.name}
              className="club-logo"
              onClick={() => goToMembers(club.name)}
            />
            <h3>{club.name}</h3>
            <p className="club-about">{club.about}</p>
            <button
              className="instagram-btn"
              onClick={() => window.open(club.instagram, "_blank")}
            >
              Visit Instagram
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Clubs;
