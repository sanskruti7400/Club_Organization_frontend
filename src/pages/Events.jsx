import React, { useState } from "react";
import "../styles/Events.css";

const Events = () => {
  const [view, setView] = useState("past");

  const pastEvents = [
    {
      id: 1,
      name: "Tech Fiesta 2025",
      description: "A national-level technical event featuring coding, robotics, and hackathons.",
      photos: ["/assets/event1.png", "/assets/event2.png", "/assets/event3.png", "/assets/event4.png", "/assets/event5.png", "/assets/event6.png"],
      winner: "Team Alpha",
      runnerUp: "Team Innovators",
    },
    {
      id: 2,
      name: "Art Harmony 2025",
      description: "An art exhibition and live painting contest showcasing creativity.",
      photos: ["/assets/art1.png", "/assets/art2.png", "/assets/art3.png", "/assets/art4.png", "/assets/art5.png"],
      winner: "Sia Kapoor",
      runnerUp: "Aarav Patil",
    },
  ];

  const futureEvents = [
    {
      id: 1,
      name: "Sports Fest 2026",
      description: "A two-day sports celebration including football, cricket, and badminton tournaments.",
      date: "March 15–16, 2026",
    },
    {
      id: 2,
      name: "Cultural Night 2026",
      description: "An evening of dance, drama, and musical performances by students.",
      date: "April 10, 2026",
    },
  ];

  const currentEvents = view === "past" ? pastEvents : futureEvents;

  return (
    <div className="events-page">
      <h2 className="title">✨ College Events Showcase ✨</h2>

      <div className="event-toggle">
        <button
          className={view === "past" ? "active" : ""}
          onClick={() => setView("past")}
        >
          Past Events
        </button>
        <button
          className={view === "future" ? "active" : ""}
          onClick={() => setView("future")}
        >
          Future Events
        </button>
      </div>

      <div className="events-container">
        {view === "past" ? (
          currentEvents.map((event) => (
            <div key={event.id} className="event-card">
              <h3>{event.name}</h3>
              <p className="description">{event.description}</p>

              <div className="photos-grid">
                {event.photos.map((p, index) => (
                  <img key={index} src={p} alt={`Event ${index}`} />
                ))}
              </div>

              <div className="winners">
                <p><strong>🏆 Winner:</strong> {event.winner}</p>
                <p><strong>🥈 Runner-up:</strong> {event.runnerUp}</p>
              </div>
            </div>
          ))
        ) : (
          currentEvents.map((event) => (
            <div key={event.id} className="event-card future">
              <h3>{event.name}</h3>
              <p className="description">{event.description}</p>
              <p className="date"><strong>📅 Date:</strong> {event.date}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Events;
