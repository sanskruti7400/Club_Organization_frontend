import React, { useState } from "react";
import "../styles/Tasks.css";

const eventsData = [
  {
    id: 1,
    club: "Science Club",
    name: "Tech Fiesta 2025",
    rounds: ["Technical Round", "Quiz Round", "Presentation Round"]
  },
  {
    id: 2,
    club: "Art Club",
    name: "Art Harmony 2025",
    rounds: ["Drawing Round", "Sculpture Round", "Creative Writing Round"]
  },
  {
    id: 3,
    club: "Sports Club",
    name: "Inter-College Sports Meet",
    rounds: ["100m Sprint", "Relay Race", "Long Jump"]
  }
];

const Tasks = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedEventId, setExpandedEventId] = useState(null);

  const filteredEvents = eventsData.filter(event =>
    event.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleExpand = (id) => {
    setExpandedEventId(expandedEventId === id ? null : id);
  };

  return (
    <div className="tasks-page">
      <h2>🎯 Events & Tasks</h2>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search events..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="events-grid">
        {filteredEvents.map(event => (
          <div key={event.id} className="event-card">
            <div className="event-header" onClick={() => toggleExpand(event.id)}>
              <h3>{event.name}</h3>
              <p className="club-name">{event.club}</p>
            </div>
            {expandedEventId === event.id && (
              <ul className="rounds-list">
                {event.rounds.map((round, idx) => (
                  <li key={idx}>{round}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tasks;
