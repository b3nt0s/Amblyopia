import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserAuth } from "../context/AuthContext";

const Signin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const { signInUser } = UserAuth();
    const navigate = useNavigate();

    const handleSignIn = async (e) => {
            e.preventDefault();
            const { session, error } = await signInUser(email, password);

            if (error) {
                setError(error);

                setTimeout(() => {
                    setError("");
                }, 5000);
            } else {
                navigate("/profile");
            }

            if (session) {
                closeModal();
                setError("");
            }
    };

    return (
      <section id="center">
        <div>
        <form onSubmit={handleSignIn} className = "counter">
            <h2 className="font-bold pb-2">Sign in</h2>
            <p>
                Don't have an account yet? <Link to="/signup">Sign up</Link>
            </p>
            <div className = "flex flex-col py-4">
                {/* <label htmlFor="Email">Email</label> */}
                < input
                onChange={(e) => setEmail(e.target.value)}
                className="counter"
                type="email"
                name="email"
                id="email"
                placeholder="Email"
                />
                {/* <label htmlFor="Password">Password</label> */}
                <input 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="Password" 
                className="counter" 
                type="password"
                name="password"
                id="password"
                />
                <button className="counter">Sign In</button>
                {error && <p className="text-red-600 text-center pt-4">{error}</p>}
            </div>
        </form>
        </div>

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
};

export default Signin;