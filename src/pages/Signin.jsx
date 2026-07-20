import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserAuth } from "../context/AuthContext";
import "./Signin.css";

const Signin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);

    const { signInUser, signInWithGoogle } = UserAuth();
    const navigate = useNavigate();

    const handleSignIn = async (e) => {
      e.preventDefault();
      const { success, error } = await signInUser(email, password);

      if (!success) {
        setError(error);
        setTimeout(() => setError(""), 5000);
      } else {
        setError("");
        navigate("/");
      }
    };

    return (
        <section id="center">
            <div className="auth-card">
                <h2>Sign in</h2>
                <p>
                    Don't have an account yet? <Link to="/signup">Sign up</Link>
                </p>

                <form onSubmit={handleSignIn} className="auth-form">
                    <input
                        onChange={(e) => setEmail(e.target.value)}
                        className="auth-input"
                        type="email"
                        placeholder="Email"
                    />
                    <input
                        onChange={(e) => setPassword(e.target.value)}
                        className="auth-input"
                        type="password"
                        placeholder="Password"
                    />
                    <button className="counter" type="submit">Sign In</button>
                    {error && <p className="auth-error">{error}</p>}
                </form>

                <div className="auth-divider">or</div>

                <button
                    type="button"
                    className="google-signin-btn"
                    onClick={signInWithGoogle}
                >
                    Sign in with Google
                </button>
            </div>
        </section>
    );
};

export default Signin;