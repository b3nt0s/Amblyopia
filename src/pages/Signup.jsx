import React, {useState} from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserAuth } from "../context/AuthContext";

const Signup = () => {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState(null);
const [loading, setLoading] = useState(false);

const { signUpNewUser, session } = UserAuth();
const navigate = useNavigate()
console.log(session);

const handleSignUp = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
        const result = await signUpNewUser(email, password)

        if(result.success) {
            navigate('/profile')
        }
        else {
            setError(result.error.message);
        }
    } catch (err) {
        setError("an error occurred");
    } finally {
        setLoading(false);
    }
};

return (
    <div>
        <form onSubmit={handleSignUp} className ="counter">
            <h2 className="font-bold pb-2">Signup </h2>
            <p>
                Already have an account? <Link to= "/signin" className="counter">Sign In</Link>
            </p>
            <div className="flex flex-col py-4">
                <
                    input 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="Email" 
                className="counter" 
                type="email"
                />
                <input 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="Password" 
                className="counter" 
                type="password"
                />
                <button type="submit" disabled={loading} className="counter">
                    Sign up
                </button>
                {error && <p className="text-red-600 text-center pt-4">{error}</p>}
            </div>
        </form>
    </div>
    );
};

export default Signup;