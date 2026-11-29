import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const location = useLocation();
    const navigate = useNavigate();
    const { login } = useAuth();

    const destino = location.state?.from?.pathname || "/"

    const manejarLogin = async (evento) => {
        evento.preventDefault();
        try {
            await login(email, password);

            //REVISAR PARA COLOCAR TAOST
            alert("¡Inicio de sesión exitoso!");
            navigate(destino, {replace: true });
        } catch (error) {
            console.log("Error en el login: ", error.code, error.message);
            alert("Error: " + error.message);
        }
    };

    return (
        <div className="formulario">
            <h2>Iniciar Sesión</h2>
            <form className="form" onSubmit={manejarLogin}>
                <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(evento) => setEmail(evento.target.value)}
                />
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(evento) => setPassword(evento.target.value)}
                />
                <button type="submit">Ingresar</button>
                <br />
                <p>No estás registrado?</p><Link to="/registro">Regístrate</Link>
            </form>
        </div>
    );
};

export default Login;