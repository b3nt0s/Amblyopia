import { useState } from 'react';
import { UserAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import './Profile.css';

function Profile() {
  const { session, signOut } = UserAuth();
  const [activeTab, setActiveTab] = useState('pong');

  // If user tries to brute force profile, give error page
  if (!session?.user) {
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
          <img
            src={session?.user?.picture}
            alt={session?.user?.name}
            className="profile-avatar"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="profile-info">
          <h1>{session?.user?.name}</h1>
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
        <button
          className={`tab ${activeTab === 'pong' ? 'active' : ''}`}
          onClick={() => setActiveTab('pong')}
        >
          Pong
        </button>
        <button
          className={`tab ${activeTab === 'other' ? 'active' : ''}`}
          onClick={() => setActiveTab('other')}
        >
          Coming Soon
        </button>
        <button
          className={`tab ${activeTab === 'other1' ? 'active' : ''}`}
          onClick={() => setActiveTab('other1')}
        >
          Coming Soon
        </button>
      </div>

      <div className="profile-section">
        <h3 className="section-label">Performance Overview</h3>
        {activeTab === 'pong' ? (
          <p className="placeholder-text">Pong stats go here.</p>
        ) : (
          <p className="placeholder-text">Work in Progress!</p>
        )}
      </div>
    </section>
  );
}

export default Profile;
