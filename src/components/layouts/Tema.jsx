import { useState, useEffect } from "react";

const Tema = () => {

    const [tema, setTema] = useState(
        localStorage.getItem("tema") || "light"
    );

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", tema);
        localStorage.setItem("tema", tema);
    }, [tema]);

    const cambiarTema = () => {
        setTema(tema === "light" ? "dark" : "light");
    };

    return (
        <button onClick={cambiarTema}>
            {tema === "light" ? "🌙 Oscuro" : "☀️ Claro"}
        </button>
    );
};

export default Tema;