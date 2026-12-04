import { useState, useEffect } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../../firebase/config";
import { Link } from "react-router-dom";
import { useSearch } from "../../context/SearchContext";
import Paginacion from "../../components/Paginacion";
import estilo from "./Productos.module.css";

const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [paginaActual, setPaginaActual] = useState(1);
  const { busqueda } = useSearch();

  const tamanoPagina = 4; // Productos por página

  //  Traemos TODOS los productos una sola vez
  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const productosRef = collection(db, "productos");
        const q = query(productosRef, orderBy("nombre", "asc"));
        const resp = await getDocs(q);

        const listaProductos = resp.docs.map((doc) => ({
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

  //  Cada vez que cambia la búsqueda, volvemos a la página 1 de los resultados
  useEffect(() => {
    setPaginaActual(1);
  }, [busqueda]);

  if (cargando) return <p>Cargando productos...</p>;

  //  Filtramos sobre TODO el catálogo de Firebase
  const productosFiltrados = productos.filter((prod) => {
    if (!busqueda.trim()) return true; // Si no hay búsqueda, pasan todos
    const termino = busqueda.toLowerCase();
    return (
      prod.nombre?.toLowerCase().includes(termino) ||
      prod.categoria?.toLowerCase().includes(termino)
    );
  });

  //  Calculamos las páginas en base a los productos filtrados
  const totalPaginas = Math.ceil(productosFiltrados.length / tamanoPagina);
  const indiceInicio = (paginaActual - 1) * tamanoPagina;
  const productosVisibles = productosFiltrados.slice(
    indiceInicio,
    indiceInicio + tamanoPagina
  );

  return (
    <div>
      <h1>Productos</h1>

      <div className={estilo.listaProductos}>
        {productosVisibles.length === 0 ? (
          <p>
            {busqueda
              ? `No se encontraron productos para "${busqueda}".`
              : "No hay productos disponibles."}
          </p>
        ) : (
          productosVisibles.map((prod) => (
            <Link
              key={prod.id}
              to={`/productos/${prod.id}`}
              className={estilo.producto}
            >
              {prod.imagen && <img src={prod.imagen} alt={prod.nombre} />}

              <div className={estilo.tarjeta}>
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

      {/* Solo mostramos la paginación si hay más de 1 página de resultados */}
      {totalPaginas > 1 && (
        <Paginacion
          paginaActual={paginaActual}
          totalPaginas={totalPaginas}
          alCambiarPagina={(nuevaPagina) => setPaginaActual(nuevaPagina)}
          deshabilitado={cargando}
        />
      )}
    </div>
  );
};

export default Productos;
