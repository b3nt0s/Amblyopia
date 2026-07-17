import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserAuth } from "../context/AuthContext"
import eyeIcon from '../assets/eye.svg'

function Header() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const { session, signOut } = UserAuth();
  
  console.log(session)

  return (
    <header id="site-header">
      <img
        src={eyeIcon}
        alt="Amblyopia Home"
        className="header-logo"
        onClick={() => navigate('/')}
      />

      {!session?.user ? (
        <div className="auth-buttons">
          <button
            type="button"
            className="counter"
            onClick={() => navigate('/signin')}
          >
            Sign In
          </button>
          {
          <button
            type="button"
            className="counter outline"
            onClick={() => navigate('/signup')}
          >
            Sign Up
          </button>
          }
        </div>
      ) : (
        <div className="profile-menu">
          <button
            type="button"
            className="profile-icon-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Account menu"
          >
            <img 
            src={session?.user?.picture}
            alt={session?.user?.name}
            className="profile-icon"
            referrerPolicy="no-referrer"
            />
          </button>

          {menuOpen && (
            <div className="profile-dropdown">
              <p>Hi, {session?.user?.name}</p>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  navigate('/profile')
                }}
              >
                View Profile
              </button>
              <button
                type="button"
                onClick={() => {
                  logout();
                  setMenuOpen(false);
                  navigate('/');
                }}
              >
                Log Out
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

export default Header;