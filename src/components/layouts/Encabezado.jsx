import estilo from "./Encabezado.module.css";
import { Link } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext";
import { useAuth } from "../../context/AuthContext";
import Tema from "./Tema";

function Encabezado() {
  const { itemsEnCarrito } = useCarrito();
  const totalItems = itemsEnCarrito();
  const { user, logout, loading } = useAuth();

  return (
    <div className={estilo.header}>
      <img
        className={estilo.logo}
        src={`${import.meta.env.BASE_URL}/favicon.ico`}
      />
      <h1>IRON STRING</h1>

    {/*Tema claro/oscuro(ver Tema.jsx)*/}
      <Tema />

    {/*Oculta los botones carrito y logout si no se inicio sesion*/}
      {!user ? (
        <div>
          <Link to="/login">
            <button>Ingresar</button>
          </Link>

          <Link to="/registro">
            <button>Registrarse</button>
          </Link>
        </div>
      ) : (
        <div>
          <Link to="/carrito" className={estilo.carrito}>
            <button className={estilo.botonCarrito}>
              <svg
                xmlns="http://w3.org"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {totalItems > 0 && <span className={estilo.item}>{totalItems}</span>}
            </button>
          </Link>

          <button onClick={logout}>Cerrar sesión</button>
        </div>
      )}
    </div>
  );
};

export default Encabezado;
