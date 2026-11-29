import { Route, Routes } from "react-router-dom";
import Layout from "./components/layouts/Layout";
import Inicio from "./components/layouts/Inicio";
import MostrarDetalle from "./components/products/MostrarDetalle";
import Carrito from "./page/Carrito";
import Categorias from "./page/Categorias";
import Login from "./page/Login";
import Registro from "./page/Registro";
import RutaProtegida from "./components/RutaProtegida";
import Panel from "./page/Panel";
import "./app.css";

const App = () => {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/productos/:id" element={<MostrarDetalle />} />
          <Route path="/:idCategoria" element={<Categorias />} />
          <Route path="/login" element={<Login />} />
          <Route path="/Registro" element={<Registro />} />
          <Route
            path="/Panel"
            element={
              <RutaProtegida rolesPermitidos={["admin"]}>
                <Panel />
              </RutaProtegida>
            }
          />
          <Route
            path="/carrito"
            element={
              <RutaProtegida rolesPermitidos={["usuario", "admin"]}>
                <Carrito />
              </RutaProtegida>
            }
          />
        </Route>
      </Routes>
    </>
  );
};


export default App;