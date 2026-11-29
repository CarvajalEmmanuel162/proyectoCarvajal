import { useState, useEffect } from "react";
import { collection, addDoc, doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import FormProducto from "./FormProducto";

const estadoInicial = {
    nombre: "",
    precio: "",
    stock: "",
}

const FormProductoContainer = ({ productoAEditar, onProductoAgregado }) => {
    const [datosForm, setDatosForm] = useState(estadoInicial);
    const [imagen, setImagen] = useState(null);
    const [cargando, setCargando] = useState(false);
    const [errores, setErrores] = useState({});

    useEffect(() => {
        if (productoAEditar) {
            setDatosForm(productoAEditar);
        } else {
            setDatosForm(estadoInicial)
        }
        setErrores({});
    }, [productoAEditar]);

    const manejarCambio = (evento) => {
        const { name, value } = evento.target;
        setDatosForm(prev => ({
            ...prev, [name]: value,
        }));
        if (errores[name]) {
            setErrores(prev => ({ ...prev, [name]: null }));
        }
        //ajuste de altura para el input "descripcion"
        if (name === "descripcion") {
            evento.target.style.height = "auto";
            evento.target.style.height = `${evento.target.scrollHeight}px`;
        }
    };

    const manejarCambioImagen = (evento) => {
        const archivo = evento.target.files[0];
        setImagen(archivo);
        if (archivo && errores.imagen) {
            setErrores(prev => ({ ...prev, imagen: null }));
        }
    };

    const validarFormulario = () => {
        const nuevosErrores = {};

        if (!datosForm.nombre.trim()) {
            nuevosErrores.nombre = "El nombre no puede quedar vacío.";
        }

        if (!datosForm.precio) {
            nuevosErrores.precio = "El precio no puede quedar vacío";
        } else if (Number(datosForm.precio) <= 0) {
            nuevosErrores.precio = "El precio debe ser mayor a 0.";
        }

        if (datosForm.stock === "" || datosForm.stock === undefined) {
            nuevosErrores.stock = "El stock no puede quedar vacío.";
        } else if (Number(datosForm.stock) <= 0) {
            nuevosErrores.stock = "El stock no puede ser un número negativo.";
        }

        if (!datosForm.categoria) {
            nuevosErrores.categoria = "Por favor seleccionar una categoria.";
        }

        if (!datosForm.descripcion.trim()) {
            nuevosErrores.descripcion = "La descripcion es requerida.";
        }

        if (!productoAEditar && !imagen) {
            nuevosErrores.imagen = "Debes seleccionar una imagen para el nuevo producto.";
        }

        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    const subirImagenImgbb = async (file) => {
        const apiKey = "df259a9212f2405ff031804760a89b1d";
        const formData = new FormData();
        formData.append("image", imagen);

        const respuestaImgbb = await fetch(
            `https://api.imgbb.com/1/upload?key=${apiKey}`,
            {
                method: "POST",
                body: formData,
            }

        );

        const datos = await respuestaImgbb.json();
        if (!datos.success) throw new Error("Error al subir la imagen.");
        return datos.data.url;
    };
    ///
    const manejarEnvio = async (evento) => {
        evento.preventDefault();

        if (!validarFormulario()) return;

        setCargando(true);

        try {
            let urlImagen = datosForm.imagen || "";

            if (imagen) {
                urlImagen = await subirImagenImgbb(imagen);
            }

            console.log("Subiendo imagen a Imgbb...");

            const datosAEnviar = {
                ...datosForm,
                precio: Number(datosForm.precio),
                stock: Number(datosForm.stock),
                categoria: datosForm.categoria.trim().toLowerCase(),
                imagen: urlImagen
            };

            if (productoAEditar) {
                const docRef = doc(db, "productos", productoAEditar.id);
                await updateDoc(docRef, datosAEnviar);
                //cambiar el alert por un toast
                alert("Producto actualizado con exito");

                if (onProductoAgregado) {
                    onProductoAgregado({ id: productoAEditar.id, ...datosAEnviar }, true);
                }
            } else {
                const docRef = await addDoc(collection(db, "productos"), datosAEnviar);

                alert("Producto guardado con exito");

                if (onProductoAgregado) {
                    onProductoAgregado({ id: docRef.id, ...datosAEnviar }, false);
                }
            }

            setDatosForm(estadoInicial);
            setImagen(null);
            //*************** */

        } catch (error) {
            console.error("Error en el proceso de envío:", error);
            alert("Hubo un error al subir la imagen. Por favor, intentá de nuevo.");
        } finally {
            setCargando(false);
        }
    };

    return (
        <div>
            <FormProducto
                manejarCambio={manejarCambio}
                manejarEnvio={manejarEnvio}
                manejarCambioImagen={manejarCambioImagen}
                datosForm={datosForm}
                cargando={cargando}
                esEdicion={!!productoAEditar}
                errores={errores}
            />
        </div>
    );
};

export default FormProductoContainer;