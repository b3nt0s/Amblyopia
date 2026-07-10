import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';

function Signin() {
  // old signin function
  /*const [name, setName] = useState('');*/
  const { signin } = useAuth();
  const navigate = useNavigate();

  const handleGoogleSuccess = (credentialResponse) => {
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
        onSuccess={handleGoogleSuccess}
        onError={() => console.log('Google signin failed')}
      />
    </section>
  );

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