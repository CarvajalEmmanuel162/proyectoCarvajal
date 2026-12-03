import { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import FormProductContainer from '../components/products/FormProductoContainer';
import Cupon from '../components/Cupon';
import estilo from './Panel.module.css';

const Panel = () => {
    const [tabActivo, setTabActivo] = useState('productos');
    const [productos, setProductos] = useState([]);
    const [productoAEditar, setProductoAEditar] = useState(null);
    const [modalAbierto, setModalAbierto] = useState(false);

    // Carga inicial de productos desde Firestore
    useEffect(() => {
        const fetchProductos = async () => {
            try {
                const productosRef = collection(db, "productos");
                const resp = await getDocs(productosRef);
                setProductos(resp.docs.map(doc => ({ ...doc.data(), id: doc.id })));
            } catch (error) {
                console.error("Error al obtener los productos:", error);
            }
        };

        fetchProductos();
    }, []);

    const eliminarProducto = async (id) => {
        if (!window.confirm("¿Está seguro de que desea eliminar este producto?")) return;

        try {
            await deleteDoc(doc(db, "productos", id));
            setProductos(prev => prev.filter((prod) => prod.id !== id));
        } catch (error) {
            console.error("Error al eliminar el producto:", error);
            alert("Hubo un error al intentar eliminar el producto.");
        }
    };

    const abrirModalAgregar = () => {
        setProductoAEditar(null);
        setModalAbierto(true);
    };

    const abrirModalEditar = (producto) => {
        setProductoAEditar(producto);
        setModalAbierto(true);
    };

    const cerrarModal = () => {
        setProductoAEditar(null);
        setModalAbierto(false);
    };

    const handleProductoGuardado = (productoGuardado, esEdicion) => {
        if (esEdicion) {
            setProductos(prev => prev.map(p => p.id === productoGuardado.id ? productoGuardado : p));
        } else {
            setProductos(prev => [...prev, productoGuardado]);
        }
        cerrarModal();
    };

    return (
        <div className={estilo.container}>
            <h2 className={estilo.title}>Panel de Administración</h2>

            {/* Navegación por pestañas */}
            <div className={estilo.tabs}>
                <button
                    className={`${estilo.tab} ${tabActivo === 'productos' ? estilo.activeTab : ''}`}
                    onClick={() => setTabActivo('productos')}
                >
                    Productos
                </button>
                <button
                    className={`${estilo.tab} ${tabActivo === 'cupones' ? estilo.activeTab : ''}`}
                    onClick={() => setTabActivo('cupones')}
                >
                    Cupones
                </button>
            </div>

            {/* Contenido según la pestaña activa */}
            {tabActivo === 'productos' && (
                <section>
                    <div className={estilo.sectionHeader}>
                        <h3 className={estilo.sectionTitle}>Listado de Productos</h3>
                        <button className={estilo.btnPrimary} onClick={abrirModalAgregar}>
                            <span>+</span> Agregar Producto
                        </button>
                    </div>

                    {productos.length === 0 ? (
                        <p className={estilo.emptyText}>No hay productos cargados todavía.</p>
                    ) : (
                        <div className={estilo.tableContainer}>
                            <table className={estilo.table}>
                                <thead>
                                    <tr>
                                        <th>Imagen</th>
                                        <th>Nombre</th>
                                        <th>Categoría</th>
                                        <th>Cantidad</th>
                                        <th>Precio</th>
                                        <th style={{ textAlign: 'right' }}>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {productos.map(prod => (
                                        <tr key={prod.id}>
                                            <td data-label="Imagen">
                                                <img
                                                    src={prod.imagen}
                                                    alt={prod.nombre}
                                                    className={estilo.productImg}
                                                />
                                            </td>
                                            <td data-label="Nombre"><strong>{prod.nombre}</strong></td>
                                            <td data-label="Categoria">{prod.categoria || '-'}</td>
                                            <td data-label="Cantidad">{prod.stock}</td>
                                            <td data-label="Precio">${prod.precio}</td>
                                            <td data-label="Acciones" style={{ textAlign: 'right' }}>
                                                <button
                                                    className={estilo.btnOutline}
                                                    onClick={() => abrirModalEditar(prod)}
                                                >
                                                    Editar
                                                </button>
                                                <button
                                                    className={estilo.btnDanger}
                                                    onClick={() => eliminarProducto(prod.id)}
                                                >
                                                    Eliminar
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            )}

            {tabActivo === 'cupones' && (
                <section>
                    <Cupon />
                </section>
            )}

            {/* Modal para agregar o editar producto */}
            {modalAbierto && (
                <div className={estilo.modalOverlay} onClick={cerrarModal}>
                    <div className={estilo.modalContent} onClick={e => e.stopPropagation()}>
                        <div className={estilo.modalHeader}>
                            <h3 className={estilo.sectionTitle}>
                                {productoAEditar ? 'Editar Producto' : 'Agregar Nuevo Producto'}
                            </h3>
                            <button className={estilo.btnClose} onClick={cerrarModal}>✕</button>
                        </div>

                        <FormProductContainer
                            productoAEditar={productoAEditar}
                            setProductoAEditar={setProductoAEditar}
                            onProductoAgregado={(producto, esEdicion) => handleProductoGuardado(producto, esEdicion)}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Panel;