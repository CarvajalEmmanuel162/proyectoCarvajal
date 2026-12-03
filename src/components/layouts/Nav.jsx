import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSearch } from "../../context/SearchContext";
import estilo from "./Nav.module.css"

const Nav = () => {

    const [menuAbierto, setMenuAbierto] = useState(false);
    const cerrarMenu = () => {
        setMenuAbierto(false);
    }
    const { busqueda, setBusqueda } = useSearch();
    const navigate = useNavigate();
    const location = useLocation();

    const manejarCambio = (evento) => {
        const valor = evento.target.value;
        setBusqueda(valor);

        // Si el usuario escribe y no esta en la page productos, lo llevamos alli
        if (location.pathname !== "/") {
            navigate("/");
        }
    };

    return (
        <nav className={estilo.nav}>

            <button
                className={estilo.botonMenu}
                onClick={() => setMenuAbierto(!menuAbierto)}
                aria-label="Abrir menú"
                aria-expanded={menuAbierto}
            >
                {menuAbierto ? '✕' : '☰'}
            </button>

            <ul className={`${estilo.lista} ${menuAbierto ? estilo.abierta : ""}`}>
                <li className={estilo.listado}>
                    <form
                        className={estilo.searchForm}
                        onSubmit={(evento) => evento.preventDefault()}
                    >
                        <input
                            type="text"
                            placeholder="Buscar productos..."
                            className={estilo.searchInput}
                            value={busqueda}
                            onChange={manejarCambio}
                        />
                        {busqueda && (
                            <button
                                type="button"
                                className={estilo.clearButton}
                                onClick={() => setBusqueda("")}
                            >
                                ✕
                            </button>
                        )}
                    </form>
                </li>
                <li>
                    <Link to="/" className={estilo.listado} onClick={cerrarMenu}>
                        Inicio
                    </Link>
                </li>
                <li>
                    <Link to="/pedales" className={estilo.listado} onClick={cerrarMenu}>
                        Pedales
                    </Link>
                </li>
                <li>
                    <Link to="/guitarras" className={estilo.listado} onClick={cerrarMenu}>
                        Guitarras
                    </Link>
                </li>
                <li>
                    <Link to="/amplificadores" className={estilo.listado} onClick={cerrarMenu}>
                        Amplificadores
                    </Link>
                </li>
                <li>
                    <Link to="/panel" className={estilo.listado}>
                        Gestion
                    </Link>
                </li>
            </ul>
        </nav>
    )
}
export default Nav;



/*
<ul className={estilo.lista}>
                <li><Link to="/" className={estilo.listado}> Inicio </Link></li>
                <li><Link to="/pedales" className={estilo.listado}>Pedales</Link></li>
                <li><Link to="/guitarras" className={estilo.listado}>Guitarras</Link></li>
                <li><Link to="/amplificadores" className={estilo.listado}>Amplificadores</Link></li>
                <li><Link to="/panel" className={estilo.listado}>Gestion</Link></li>
            </ul>*/