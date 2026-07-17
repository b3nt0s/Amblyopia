import { createContext, useEffect, useState, useContext } from "react";
import { supabase } from "../components/SupabaseClient";

const AuthContext = createContext()

export const AuthContextProvider = ({children}) => {
    const [session, setSession] = useState(undefined)
    const [loading, setLoading] = useState(true);

    // Sign up function
    const signUpNewUser = async (email, password, firstName, lastName) => {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    first_name: firstName,
                    last_name: lastName,
                    full_name: `${firstName} ${lastName}`,
                },
            },
        });

        if(error) {
            console.error("there was a problem signing up: ", error);
            return { success: false, error };
        }
        return { success: true, data };
    }; 

    // Sign in function
    const signInUser = async ( email, password ) => {
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email.toLowerCase(),
                password: password,
            });
            if (error) {
                console.error("sign in error occured: ", error);
                return { success: false, error: error.message };
            }
            console.log("sign-in success");
            return { success: true, data };
        } catch(error) {
            console.error("an error occurred: ", error);
        }
    };

    // Sign in with Google
    const signInWithGoogle = async () => {
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
        });
        if (error) {
            console.error("Google sign in error: ", error);
        }
    };

    useEffect(() => {
        supabase.auth.getSession().then(({data: { session }}) => {
            setSession(session);
            //setLoading(false);
        });

        const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            //setLoading(false);
        });

        return () => listener.subscription.unsubscribe();
    },[]);

    //  Sign out
    const signOut = async () => {
        const { error } = await supabase.auth.signOut();
        if (error) {
            console.error("there was an error: ", error);
        }
    };

    return (
        <AuthContext.Provider value={{session, signUpNewUser, signInUser, signInWithGoogle, signOut, loading}}>
            {children}
        </AuthContext.Provider>
    );
};

export const UserAuth = () => {
    return useContext(AuthContext);
} 