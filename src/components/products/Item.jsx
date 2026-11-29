import estilo from "./Item.module.css";
import { Link } from "react-router-dom";

const Item = ({ id, nombre, precio, imagen }) => {

    return (
        <div className={estilo.card}>
            <Link to={`/productos/${id}`}>
                <h2>{nombre}</h2>
                <h2>${precio}</h2>
                <img className={estilo.foto} src={imagen} alt={nombre} />
            </Link>
        </div>
    );
};
export default Item;