import React, { useState } from "react";
import "../styles/Attendance.css";

/*
  Demo implementation:
  - eventsData holds participants + president credentials for the event (demo).
  - In production replace the credentials/verification with a backend call.
*/

const eventsData = {
  "Tech Fiesta 2025": {
    president: { username: "alice_pres", displayName: "Alice", password: "alice123" }, // demo only
    participants: [
      { id: 1, name: "Alice" },
      { id: 2, name: "Bob" },
      { id: 3, name: "Cara" },
      { id: 4, name: "David" },
    ],
  },
  "Art Harmony 2025": {
    president: { username: "sia_pres", displayName: "Sia", password: "sia123" }, // demo only
    participants: [
      { id: 5, name: "Ella" },
      { id: 6, name: "Fiona" },
      { id: 7, name: "Grace" },
      { id: 8, name: "Hannah" },
    ],
  },
};

const Attendance = () => {
  const [selectedEvent, setSelectedEvent] = useState(Object.keys(eventsData)[0]);
  const [attendance, setAttendance] = useState(() =>
    // default: all absent initially
    initAttendance(Object.keys(eventsData)[0])
  );

  const [showLogin, setShowLogin] = useState(false);
  const [authUser, setAuthUser] = useState(null); // { username, displayName }
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [authError, setAuthError] = useState("");

  function initAttendance(eventName) {
    const list = eventsData[eventName].participants;
    const map = {};
    list.forEach((p) => (map[p.id] = "Absent")); // default Absent
    return map;
  }

  const handleEventChange = (ev) => {
    const name = ev.target.value;
    setSelectedEvent(name);
    setAttendance(initAttendance(name));
    // logout previous auth when switching event
    setAuthUser(null);
  };

  // open login modal to verify president
  const requestLogin = () => {
    setAuthError("");
    setLoginForm({ username: "", password: "" });
    setShowLogin(true);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const eventObj = eventsData[selectedEvent];
    const { username, password } = loginForm;

    // Demo client-side verification (replace with backend authentication)
    if (username === eventObj.president.username && password === eventObj.president.password) {
      setAuthUser({ username, displayName: eventObj.president.displayName });
      setShowLogin(false);
      setAuthError("");
    } else {
      setAuthError("Invalid username or password for this event's president.");
    }
  };

  // Only allow marking if authUser exists and matches president username
  const canMark = () => {
    const president = eventsData[selectedEvent].president;
    return authUser && authUser.username === president.username;
  };

  // toggle mark present/absent for a participant (only allowed if authenticated)
  const markAttendance = (participantId, status) => {
    if (!canMark()) {
      requestLogin();
      return;
    }
    setAttendance((prev) => ({ ...prev, [participantId]: status }));
  };

  const submitAttendance = () => {
    // prepare payload
    const payload = {
      event: selectedEvent,
      takenBy: authUser ? authUser.displayName : null,
      timestamp: new Date().toISOString(),
      attendance: attendance, // map of id -> "Present"/"Absent"
    };

    // Demo: log to console. Replace with POST to backend: e.g. fetch('/api/attendance', {method: 'POST', body: JSON.stringify(payload)})
    console.log("Submitting attendance payload:", payload);
    alert("Attendance submitted (see console). In production post to backend API.");
  };

  const participants = eventsData[selectedEvent].participants;
  const president = eventsData[selectedEvent].president;

  return (
    <div className="attendance-page">
      <h2>📋 Attendance — Event Participants</h2>

      <div className="attendance-controls">
        <div className="select-row">
          <label>Select event:</label>
          <select value={selectedEvent} onChange={handleEventChange}>
            {Object.keys(eventsData).map((ev) => (
              <option key={ev} value={ev}>
                {ev}
              </option>
            ))}
          </select>
        </div>

        <div className="auth-row">
          {authUser ? (
            <div className="logged-in">
              Logged in as <strong>{authUser.displayName}</strong> (President) — you can take attendance
              <button className="logout-btn" onClick={() => setAuthUser(null)}>Logout</button>
            </div>
          ) : (
            <div>
              <p className="info-line">Only the event's president can take attendance.</p>
              <button className="login-btn" onClick={requestLogin}>
                Take Attendance (President Login)
              </button>
            </div>
          )}
        </div>
      </div>

      <table className="attendance-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Participant</th>
            <th>Present</th>
            <th>Absent</th>
          </tr>
        </thead>
        <tbody>
          {participants.map((p, idx) => {
            const status = attendance[p.id];
            return (
              <tr key={p.id}>
                <td>{idx + 1}</td>
                <td>{p.name}</td>
                <td>
                  <button
                    className={`mark-btn present-btn ${status === "Present" ? "active" : ""}`}
                    onClick={() => markAttendance(p.id, "Present")}
                  >
                    P
                  </button>
                </td>
                <td>
                  <button
                    className={`mark-btn absent-btn ${status === "Absent" ? "active" : ""}`}
                    onClick={() => markAttendance(p.id, "Absent")}
                  >
                    A
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="submit-row">
        <button
          className="submit-btn"
          onClick={() => {
            if (!canMark()) {
              requestLogin();
              return;
            }
            submitAttendance();
          }}
        >
          Submit Attendance
        </button>
      </div>

      {/* Login Modal */}
      {showLogin && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>President Login — {selectedEvent}</h3>
            <p>President: <strong>{president.displayName}</strong></p>
            <form onSubmit={handleLoginSubmit}>
              <label>Username</label>
              <input
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                required
              />
              <label>Password</label>
              <input
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                type="password"
                required
              />
              {authError && <p className="auth-error">{authError}</p>}
              <div className="modal-actions">
                <button type="submit" className="modal-login">Login</button>
                <button type="button" className="modal-cancel" onClick={() => setShowLogin(false)}>Cancel</button>
              </div>
            </form>
            <p className="note">Demo login: use event's president username & password from sample data (client-side demo).</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendance;
