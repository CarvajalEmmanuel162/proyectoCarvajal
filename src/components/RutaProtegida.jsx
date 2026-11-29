import { useAuth } from "../context/AuthContext";
import { Navigate, useLocation } from "react-router-dom";

const RutaProtegida = ({ children, rolesPermitidos }) => {

    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading)
        return <div>Cargando...</div>;

    // if (!user || (rolesPermitidos && !rolesPermitidos.includes(user.rol)))
    //     return <Navigate to="/login" />;

    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />
    }

    if ((rolesPermitidos && !rolesPermitidos.includes(user.rol))) {
        return <Navigate to="/" replace />
    }

    return <>{children}</>;
};

export default RutaProtegida;