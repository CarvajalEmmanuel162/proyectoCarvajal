import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import { useAuth } from "../context/AuthContext";

const Registro = () => {
    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);

    const navigate = useNavigate();
    const { signup } = useAuth();

    const manejarSubmit = async (evento) => {
        evento.preventDefault();
        setError(null);

        try {
            const credencialUsuario = await signup(email, password);
            const user = credencialUsuario.user;

            await setDoc(doc(db, "usuarios", user.uid), {
                nombre: nombre,
                apellido: apellido,
                rol: "usuario",
                email: email
            });

            navigate("/");
        } catch (error) {
            if (error.code === "auth/email-already-in.use") {
                const quiereLoguearse = window.confirm(
                    "Este correo electrónico ya está registrado. ¿Desea intentar iniciar sesión?"
                );

                if (quiereLoguearse) {
                    navigate("/login");
                } else {
                    navigate("/");
                }
            } else {
                setError(
                    "Ocurrió un error al registrar el ususario. Verificar los datos e intente nuevamente"
                );
                console.log("Error en el registro: ", error.message);
            }
        }
    };

    return (
        <div className="formulario">
            <h2>Crear un nueva cuenta</h2>
            <form className="form" onSubmit={manejarSubmit}>
                <div>
                    <label>Nombre </label>
                    <input
                        type="text"
                        value={nombre}
                        onChange={(evento) => setNombre(evento.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Apellido </label>
                    <input
                        type="text"
                        value={apellido}
                        onChange={(evento) => setApellido(evento.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Correo Electrónico </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(evento) => setEmail(evento.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Contraseña </label>
                    <input type="password"
                    value={password}
                    onChange={(evento) => setPassword(evento.target.value)}
                    required
                    placeholder="Mínimo 6 caracteres"
                    />
                </div>
                {error && <p>{error}</p>}
                <button type="submit">Registrarse</button>
                <br />
                 <p>Ya estás registrado?</p> <Link to="/login">Ingresar</Link>
            </form>
        </div>
    );
};

export default Registro;