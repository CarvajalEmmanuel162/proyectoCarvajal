import { Link } from "react-router-dom";
import estilo from "./Nav.module.css"

const Nav = () => {
    return (
        <nav className={estilo.nav}>
            <ul className={estilo.lista}>
                <li><Link to="/" className={estilo.listado}> Inicio </Link></li>
                <li><Link to="/pedales" className={estilo.listado}>Pedales</Link></li>
                <li><Link to="/guitarras" className={estilo.listado}>Guitarras</Link></li>
                <li><Link to="/amplificadores" className={estilo.listado}>Amplificadores</Link></li>
                <li><Link to="/panel" className={estilo.listado}>Gestion</Link></li>
            </ul>
        </nav>
    )
}
export default Nav;