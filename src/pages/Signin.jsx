import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useGoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';

function Signin() {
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
}

export default Signin;