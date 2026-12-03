import { Link } from "react-router-dom";
import { useCarrito } from "../context/CarritoContext";
import estilo from "./Carrito.module.css";

const Carrito = () => {
    const {
        carrito,
        limpiarCarrito,
        eliminarDelCarrito,
        incrementarCantidad,
        decrementarCantidad,
        itemsEnCarrito,
        cobroTotal
    } = useCarrito();
     const totalItems = itemsEnCarrito();
    if (carrito.length === 0) {
        return (
            <div>
                <h1>Carrito vacío</h1>
                <img className={estilo.carro} src={`${import.meta.env.BASE_URL}/3447.jpg`} alt="" />
                <p>Aquí se mostrarán los productos que agregaste.</p>
            </div>
        );
    }

    return (
        <>
            <h2>Carrito de compras</h2>

            <div className={estilo.carrito}>

                {/* Listado de productos */}
                <div className={estilo.productos}>
                    {carrito.map(item => (
                        <div className={estilo.lista} key={item.id}>
                            <img src={item.imagen} alt={item.nombre} />

                            <div className={estilo.detalle}>
                                <h3>{item.nombre}</h3>
                                <p>${(item.precio * item.cantidad)}</p>{/*.toFixed(2)*/}

                                <div className={estilo.botones}>
                                    <button onClick={() => decrementarCantidad(item.id)}>
                                        -
                                    </button>
                                    <span>{item.cantidad}</span>
                                    <button onClick={() => incrementarCantidad(item.id)}>
                                        +
                                    </button>
                                    <button onClick={() => eliminarDelCarrito(item.id)}>
                                        <svg
                                            xmlns="http://w3.org"
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor">
                                            <path d="M3 6h18" />
                                            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                                            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                                            <line x1="10" x2="10" y1="11" y2="17" />
                                            <line x1="14" x2="14" y1="11" y2="17" />
                                            Eliminar
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={estilo.resumen}>
                    <h3>Resumen</h3>
                    <p>Total productos comprados: {totalItems}</p>
                    <h3>Total a pagar: ${cobroTotal().toFixed(2)}</h3>
                    <button onClick={limpiarCarrito}>Vaciar carrito</button>
                </div>
            </div>

            <p>Seguir comprando: <Link to="../">Inicio</Link></p>
        </>
    );
};
export default Carrito;
