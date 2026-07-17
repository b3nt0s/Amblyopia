import { useState } from 'react';
import { UserAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import './Profile.css';
import games from '../assets/games.json'

function Profile() {
  const [activeTab, setActiveTab] = useState(games.games[0].title);
  const { session } = UserAuth();
  const user = session?.user;

  // If user tries to brute force profile, give error page
  if (!user) {
    return <Navigate to="/NotLoggedIn" replace />;
  }

  // Demo stats — replace with real data once tracked
  const stats = {
    sessions: 67,
    level: 21,
    joined: 'March 2024',
    streak: 14,
  };

  return (
    <section className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar-wrap">
          {user.user_metadata?.avatar_url ? (
            <img
              src={user.user_metadata.avatar_url}
              alt={user.user_metadata.full_name}
              className="profile-avatar"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="profile-avatar-letter">
              {(user.user_metadata?.first_name?.[0] || user.email[0]).toUpperCase()}
            </div>
          )}
        </div>

        <div className="profile-info">
          <h1>{session?.user?.user_metadata.full_name}</h1>
          <p className="profile-email">{session?.user?.email}</p>
          <div className="profile-meta">
            <span className="meta-item">Joined <br></br> {stats.joined}</span>
            <span className="meta-item streak">{stats.streak}-day streak</span>
          </div>
        </div>

        <div className="profile-stat-boxes">
          <div className="stat-box">
            <span className="stat-number">{stats.sessions}</span>
            <span className="stat-label">Sessions</span>
          </div>
          <div className="stat-box accent">
            <span className="stat-number">Level {stats.level}</span>
            <span className="stat-label">Rank</span>
          </div>
        </div>
      </div>

      <div className="profile-tabs">
        {games.games.map((game) => (
          <button
            key={game.uri}
            className={`tab ${activeTab === game.title ? 'active' : ''}`}
            onClick={() => setActiveTab(game.title)}
          >
            {game.title}
          </button>
        ))}
      </div>

      <div className="profile-section">
        <h3 className="section-label">Performance Overview</h3>
        {activeTab === 'PONG' ? (
          <p className="placeholder-text">Pong stats go here.</p>
        ) : (
          <p className="placeholder-text">Work in Progress!</p>
        )}
      </div>
    </section>
  );
}

export default Profile;
