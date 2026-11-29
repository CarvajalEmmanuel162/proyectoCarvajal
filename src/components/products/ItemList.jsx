import Item from "./Item";
import estilo from "./ItemList.module.css";

const ItemList = ({ productos }) => {
    return (
        <>
            <div className={estilo.container}>
                {productos.map(producto => (
                    <Item key={producto.id} {...producto} />
                ))}
            </div>
        </>
    );
}

export default ItemList;