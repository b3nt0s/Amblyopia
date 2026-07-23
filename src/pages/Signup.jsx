import React, {useState} from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserAuth } from "../context/AuthContext";
import "./Signup.css";

const Signup = () => {
const [firstName, setFirstName] = useState("");
const [lastName, setLastName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState(null);

const { signUpNewUser, signInWithGoogle } = UserAuth();
const navigate = useNavigate()

const handleSignUp = async (e) => {
    e.preventDefault()
    const { success, error } = await signUpNewUser(email, password, firstName, lastName);
    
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
                <h2>Sign up</h2>
                <p>
                    Already have an account? <Link to="/signin">Sign in</Link>
                </p>

                <form onSubmit={handleSignUp} className="auth-form">
                    <div className="auth-name-row">
                        <input
                            onChange={(e) => setFirstName(e.target.value)}
                            className="auth-input"
                            type="text"
                            placeholder="First name"
                        />
                        <input
                            onChange={(e) => setLastName(e.target.value)}
                            className="auth-input"
                            type="text"
                            placeholder="Last name"
                        />
                    </div>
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
                    <button className="counter" type="submit">Sign Up</button>
                    {error && <p className="auth-error">{error}</p>}
                </form>
            </div>
        </section>
    );
};

export default Signup;