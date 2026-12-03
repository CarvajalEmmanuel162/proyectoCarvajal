
import { createContext, useState, useContext, useEffect } from "react";
import { db } from "../firebase/config";
import { doc, getDoc } from "firebase/firestore";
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

    if (!context) {
        throw new Error("useAuth debe ser usado dentro de un AuthProvider");
    }

    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const auth = getAuth();

    const obtenerUsuario = async (currentUser) => {
        if (!currentUser) {
            setUser(null);
            return null;
        }

        const userDocRef = doc(db, "usuarios", currentUser.uid);
        const userDocSnap = await getDoc(userDocRef);

        const datosUsuario = userDocSnap.exists()
            ? userDocSnap.data()
            : {};

        const usuarioCompleto = {
            ...currentUser,
            nombre: datosUsuario.nombre || "",
            rol: datosUsuario.rol || "usuario",
        };

        setUser(usuarioCompleto);

        return usuarioCompleto;
    };

    const signup = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    };

    // Login esperando la recuperación del rol
    const login = async (email, password) => {
        const resultado = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        await obtenerUsuario(resultado.user);

        return resultado;
    };

    const logout = async () => {
        await signOut(auth);
        setUser(null);
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            try {
                await obtenerUsuario(currentUser);
            } catch (error) {
                console.error("Error recuperando usuario:", error);
                setUser(null);
            } finally {
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, []);

    const value = {
        user,
        loading,
        signup,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
