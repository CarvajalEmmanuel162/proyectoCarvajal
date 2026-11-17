import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import ItemList from "./ItemList";
import FormProductoContainer from "./FormProductoContainer";
import Cupon from "../Cupon";
import estilo from "./ItemListContainer.module.css";

const ItemListContainer = () => {
    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const obtenerProductos = async () => {
            try {
                const productosRef = collection(db, "productos");
                const respuesta = await getDocs(productosRef);

                const listaProductos = respuesta.docs.map(doc => ({
                    ...doc.data(),
                    id: doc.id,
                }));

                setProductos(listaProductos);
            } catch (error) {
                setError(error.message);
            } finally {
                setCargando(false);
            }
        };

        obtenerProductos();
    }, []);

    if (cargando)
        return <div>Cargando productos...</div>;

    if (error)
        return <div>Error: {error}</div>

    return (
        <div className={estilo.cuadro}>
            <FormProductoContainer />
            <Cupon />
            <ItemList productos={productos} />
        </div>

    )
}

export default ItemListContainer;