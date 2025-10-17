import React, { useEffect, useState } from "react";
import "../styles/Feedback.css";

const feedbackData = [
  { id: 1, student: "Alice", club: "Science Club", event: "Tech Fiesta 2025", text: "Loved the technical challenges and teamwork!" },
  { id: 2, student: "Bob", club: "Art Club", event: "Art Harmony 2025", text: "Great experience showcasing our creativity." },
  { id: 3, student: "Cara", club: "Sports Club", event: "Inter-College Sports Meet", text: "Fun and competitive, well organized!" },
  { id: 4, student: "Dave", club: "Science Club", event: "Tech Fiesta 2025", text: "Learned a lot from the workshops and mentors." },
];

const Feedback = () => {
  const [animated, setAnimated] = useState([]);

  useEffect(() => {
    // animate cards one by one
    feedbackData.forEach((f, index) => {
      setTimeout(() => {
        setAnimated((prev) => [...prev, f.id]);
      }, index * 300); // delay each card by 300ms
    });
  }, []);

  return (
    <div className="feedback-page">
      <h2>💬 Student Feedback</h2>
      <div className="feedback-cards">
        {feedbackData.map((fb, idx) => (
          <div
            key={fb.id}
            className={`feedback-card ${animated.includes(fb.id) ? "show" : ""} ${idx % 2 === 0 ? "from-left" : "from-right"}`}
          >
            <h4>{fb.student}</h4>
            <p className="club-event">{fb.club} - {fb.event}</p>
            <p className="feedback-text">"{fb.text}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feedback;
