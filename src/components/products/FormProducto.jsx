const FormProducto = (
    {
        manejarCambio,
        manejarEnvio,
        manejarCambioImagen,
        datosForm,
        cargando,
        esEdicion,
        errores = {}
    }) => {
    return (
        <form onSubmit={manejarEnvio}>
            <h3>Agregar Nuevo Producto</h3>
            <div>
                <label>Nombre:</label>
                <input
                    name="nombre"
                    type="text"
                    value={datosForm.nombre}
                    onChange={manejarCambio}
                />
                {errores.nombre && <span>{errores.nombre}</span>}
            </div>
            <div>
                <label>Precio:</label>
                <input
                    name="precio"
                    type="number"
                    value={datosForm.precio}
                    onChange={manejarCambio}
                />
                {errores.precio && <span>{errores.precio}</span>}
            </div>
            <div>
                <label>Stock:</label>
                <input
                    name="stock"
                    type="number"
                    value={datosForm.stock}
                    onChange={manejarCambio}
                />
                {errores.sock && <span>{errores.stock}</span>}
            </div>
            <div>
                <label>Categoria</label>
                <select
                    name="categoria"
                    value={datosForm.categoria || ""}
                    onChange={manejarCambio}
                >
                    <option value="" disabled>Selecciona una categoría</option>
                    <option value="guitarra">Guitarra</option>
                    <option value="amplificadores">Amplificadores</option>
                    <option value="pedales">Pedales</option>
                </select>
                {errores.categoria && <span>{errores.categoria}</span>}
            </div>

            <div>
                <label >Descripción</label>
                <textarea
                    name="descripcion"
                    placeholder="Escribe los detalles del producto..."
                    value={datosForm.descripcion}
                    onChange={manejarCambio}
                />
                {errores.descripcion && <span>{errores.descripcion}</span>}
            </div>

            <div>
                <label >{esEdicion ? "Cambiar Imagen (opcional)" : "Imagen del Producto"}</label>
                <input
                    name="imagen"
                    type="file"
                    accept="imagen/*"
                    onChange={manejarCambioImagen}
                />
                {errores.imagen && <span>{errores.imagen}</span>}

                {esEdicion && datosForm.imagen && (
                    <div>
                        <spam>Imagen actual:</spam>
                        <br />
                        <img src={datosForm.imagen} alt="Vista pewvia" />
                    </div>
                )}
            </div>

            <button type="submit" disabled={cargando}>
                {cargando
                ? "Procesando..."
                : esEdicion
                ? "Guardar Cambios"
                : "Crear Producto"}
            </button>
        </form>
    );
};

export default FormProducto;