import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import '../styles/ClubDetail.css';

const ClubDetail = () => {
  const { id } = useParams();
  const [club, setClub] = useState(null);
  const [activeTab, setActiveTab] = useState('past'); // past or future
  const [showMembers, setShowMembers] = useState(false);

  useEffect(() => {
    // Replace this with backend fetch
    setClub({
      id,
      name: `Club ${id}`,
      department: 'Science',
      logo: 'https://via.placeholder.com/150',
      members: [
        { name: 'Alice', dept: 'Physics', insta: '#', linkedin: '#' },
        { name: 'Bob', dept: 'Chemistry', insta: '#', linkedin: '#' },
      ],
      pastEvents: [
        { name: 'Science Fair', photo: 'https://via.placeholder.com/150' },
        { name: 'Workshop', photo: 'https://via.placeholder.com/150' },
      ],
      futureEvents: [
        { name: 'Robotics Competition', description: 'Robotics event description', photo: 'https://via.placeholder.com/150' },
      ],
    });
  }, [id]);

  if (!club) return <div>Loading...</div>;

  return (
    <div className="club-detail">
      <div className="club-header">
        <img src={club.logo} alt={club.name} className="club-logo-large" />
        <div>
          <h2>{club.name}</h2>
          <p>{club.department}</p>
        </div>
      </div>

      <section>
        <h3>Events</h3>
        <div className="tabs">
          <button onClick={() => setActiveTab('past')} className={activeTab==='past' ? 'active' : ''}>Past Events</button>
          <button onClick={() => setActiveTab('future')} className={activeTab==='future' ? 'active' : ''}>Future Events</button>
        </div>
        <div className="events-grid">
          {activeTab === 'past' &&
            club.pastEvents.map((e, i) => (
              <div key={i} className="event-card">
                <img src={e.photo} alt={e.name} />
              </div>
            ))
          }
          {activeTab === 'future' &&
            club.futureEvents.map((e, i) => (
              <div key={i} className="event-card">
                <p><strong>{e.name}</strong></p>
                <p>{e.description}</p>
              </div>
            ))
          }
        </div>
      </section>

      <section>
        <button className="members-btn" onClick={() => setShowMembers(!showMembers)}>See Our Community</button>
        {showMembers && (
          <div className="members-grid">
            {club.members.map((m, i) => (
              <div key={i} className="member-card">
                <p><strong>{m.name}</strong></p>
                <p>{m.dept}</p>
                <p><a href={m.insta} target="_blank" rel="noreferrer">Instagram</a></p>
                <p><a href={m.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ClubDetail;
