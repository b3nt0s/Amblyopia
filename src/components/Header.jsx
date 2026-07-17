import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserAuth } from "../context/AuthContext"
import eyeIcon from '../assets/eye.svg'
import { useEffect } from 'react';

function Header() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const { session, signOut, loading } = UserAuth();
  const user = session?.user;

  useEffect(() => {
    console.log('[Header] session changed:', session?.user?.email, 'loading:', loading);
  }, [session, loading]);
  
  // Just to display Full Name if not signed with Google
  const displayName = user
    ? user.user_metadata?.full_name ||
      `${user.user_metadata?.first_name || ''} ${user.user_metadata?.last_name || ''}`.trim() ||
      user.email
    : '';

  return (
    <header id="site-header">
      <img
        src={eyeIcon}
        alt="Amblyopia Home"
        className="header-logo"
        onClick={() => navigate('/')}
      />
      {loading ? (
        <div className="auth-buttons-placeholder" style={{ width: 140, height: 40 }} />
      ) : !user ? (
        <div className="auth-buttons">
          <button
            type="button"
            className="counter"
            onClick={() => navigate('/signin')}
          >
            Sign In
          </button>
          <button
            type="button"
            className="counter outline"
            onClick={() => navigate('/signup')}
          >
            Sign Up
          </button>
        </div>
      ) : (
        <div className="profile-menu">
          <button
            type="button"
            className="profile-icon-btn"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {user.user_metadata?.avatar_url ? (
            <img 
              src={user.user_metadata.avatar_url}
              alt={user.user_metadata.full_name}
              className="profile-icon"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="profile-icon-letter">
              {(user.user_metadata?.first_name?.[0] || user.email[0]).toUpperCase()}
            </div>
          )}
          </button>

          {menuOpen && (
            <div className="profile-dropdown">
              <p>Hi, {displayName}</p>
              <button 
                onClick={() => {
                  setMenuOpen(false);
                  navigate('/profile');
                }}
              >
                View Profile
              </button>
              <button
                onClick={async () => {
                await signOut();
                setMenuOpen(false);
                navigate('/');
                }}
              >
                Log out
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

export default Header;