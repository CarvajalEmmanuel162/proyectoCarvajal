import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import { Link } from "react-router-dom";
import estilo from "./Productos.module.css";

const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const productosRef = collection(db, "productos");
        const resp = await getDocs(productosRef);

        const listaProductos = resp.docs.map(doc => ({
          ...doc.data(),
          id: doc.id,
        }));

        setProductos(listaProductos);
      } catch (error) {
        console.error("Error al obtener productos de Firestore:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerProductos();
  }, []);

  if (cargando) return <p>Cargando productos...</p>;

  return (
    <div>
      <h1>Productos</h1>

      <div className={estilo.listaProductos}>
        {productos.length === 0 ? (
          <p>No hay productos disponibles.</p>
        ) : (
          productos.map(prod => (
            <Link
              key={prod.id}
              to={`/productos/${prod.id}`}
              className={estilo.producto}
            >
              <div>
                {prod.imagen && (
                  <img
                    src={prod.imagen}
                    alt={prod.nombre}
                    style={{ width: "100px" }}
                  />
                )}

                <h3>{prod.nombre}</h3>
                <p>Categoría: {prod.categoria}</p>
                <p>Precio: ${prod.precio}</p>
                <p>Stock: {prod.stock} unidades</p>
                <hr />
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default Productos;