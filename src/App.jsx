import { Route, Routes } from "react-router-dom";
import Layout from "./components/layouts/Layout";
import ItemListContainer from "./components/products/ItemListContainer";
import Productos from "./components/products/Productos";
import MostrarDetalle from "./components/products/MostrarDetalle";
import Carrito from "./page/Carrito";
import Categorias from "./page/Categorias";
import Login from "./page/Login";
import Panel from "./page/Panel";
import "./app.css";

const App = () => {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Productos/>}/>
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/productos" element={<ItemListContainer />} />
          <Route path="/productos/:id" element={<MostrarDetalle/>} />
          <Route path="/:idCategoria" element={<Categorias/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/Panel" element={<Panel />} />
        </Route>
      </Routes>
    </>
  );
};


export default App;