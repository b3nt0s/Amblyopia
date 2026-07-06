import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import eyeIcon from '../assets/eye.svg'

function Header() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header id="site-header">
      <img
        src={eyeIcon}
        alt="Amblyopia Home"
        className="header-logo"
        onClick={() => navigate('/')}
      />

      {!user ? (
        <div className="auth-buttons">
          <button
            type="button"
            className="counter"
            onClick={() => navigate('/login')}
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
            aria-label="Account menu"
          >
            <div className="profile-icon">
              {user.name.charAt(0).toUpperCase()}
            </div>
          </button>

          {menuOpen && (
            <div className="profile-dropdown">
              <p>Hi, {user.name}</p>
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