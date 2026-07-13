import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useGoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';

function Signin() {
  // old signin function
  /*const [name, setName] = useState('');*/
  const { signin } = useAuth();
  const navigate = useNavigate();

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      // tokenResponse only gives an access_token, not name/email directly —
      // we need to fetch the user's profile info using that token
      const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
      });
      const profile = await res.json();

      signin({
        name: profile.name,
        email: profile.email,
        picture: profile.picture,
      });
      navigate('/');
    },
    onError: () => console.log('Google signin failed'),
  });

  return (
    <section id="center">
      <h2>Sign In</h2>
      <button
        type="button"
        className="google-signin-btn"
        onClick={() => handleGoogleLogin()}
      >
        Sign in with Google
      </button>
    </section>
  );

  /*const handleGoogleSuccess = (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);
    console.log('Full decoded token:', decoded);
    // decodes name, email, picture
    signin({ name: decoded.name, email: decoded.email, picture: decoded.picture });
    navigate('/');
  };

  return (
    <section id="center">
      <h2>Sign In</h2>
      <GoogleLogin
        key={isDark ? 'dark' : 'light'}
        onSuccess={handleGoogleSuccess}
        onError={() => console.log('Google signin failed')}
        theme={isDark ? 'filled_black' : 'outline'}
      />
    </section>
  );*/

  /*const handleSubmit = (e) => {
    e.preventDefault();
    login(name || 'Guest');
    navigate('/');
  };

  return (
    <section id="center">
      <form onSubmit={handleSubmit}>
        <h2>Sign In</h2>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit" className="counter">Sign In</button>
      </form>
    </section>
  );*/
}

export default Signin;