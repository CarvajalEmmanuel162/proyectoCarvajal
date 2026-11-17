import { createContext, useState, useContext, useEffect, children } from "react";
import { db } from "../firebase/config";
import { doc, getDocs } from "firebase/firestore";
import {
    getAuth,
    onAuthStateChanged,
    signOut,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
} from "firebase/auth";

export const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context)
        throw new Error("useAuth debe ser usado dentro de un AuthProvider");
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const auth = getAuth();

    const signup = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    };

    const login = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    };

    const logout = () => {
        signOut(auth);
    };

    useEffect(() => {
        const unsubscribe =onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                const userDocRef = doc(db, "usuarios", currentUser.uid);
                const userDocSnap = await getDocs(userDocRef);
                if (userDocSnap.exists() && userDocSnap.metadata().rol === "admin") {
                    setUser({ ...currentUser, rol: "admin" });
                } else {
                    setUser({ ...currentUser, rol: "usuario" });
                }
            } else {
                setUser(null);
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const value = {
        user,
        loading,
        signup,
        login,
        logout
    };
    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};