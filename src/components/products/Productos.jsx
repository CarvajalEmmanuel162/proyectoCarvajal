import { Link } from "react-router-dom";
import { db } from "../../firebase/config";
import { usePaginacion } from "../../hooks/usePaginacion"; // Verifica esta ruta
import Paginacion from "../../components/Paginacion"; // Verifica esta ruta
import { useSearch } from "../../context/SearchContext"; // Verifica esta ruta
import estilo from "./Productos.module.css";

const Productos = () => {
  const { busqueda } = useSearch();

  // 1. Reemplazamos el useState y useEffect anteriores por tu hook de paginación
  const {
    elementos: productos,
    paginaActual,
    totalPaginas,
    cargando,
    irAPagina,
  } = usePaginacion({
    db,
    nombreColeccion: "productos",
    tamanoPagina: 6,
    campoOrden: "nombre",
    direccionOrden: "asc",
  });

  if (cargando && productos.length === 0) {
    return <p>Cargando productos...</p>;
  }

  // 2. Filtramos los productos de la página actual según lo escrito en el buscador
  const productosFiltrados = productos.filter(
    (prod) =>
      prod.nombre?.toLowerCase().includes(busqueda.toLowerCase()) ||
      prod.categoria?.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div>
      <h1>Productos</h1>

      {/* 3. Mantenemos tus clases de CSS Modules y tu <Link> */}
      <div className={estilo.listaProductos}>
        {productosFiltrados.length === 0 ? (
          <p>
            {busqueda
              ? `No se encontraron productos para "${busqueda}" en esta página.`
              : "No hay productos disponibles."}
          </p>
        ) : (
          productosFiltrados.map((prod) => (
            <Link
              key={prod.id}
              to={`/productos/${prod.id}`}
              className={estilo.producto}
            >
              {prod.imagen && (
                <img src={prod.imagen} alt={prod.nombre} />
              )}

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

      {/* 4. Agregamos los botones de paginación al final */}
      <Paginacion
        paginaActual={paginaActual}
        totalPaginas={totalPaginas}
        alCambiarPagina={irAPagina}
        deshabilitado={cargando}
      />
    </div>
  );
};

export default Productos;
