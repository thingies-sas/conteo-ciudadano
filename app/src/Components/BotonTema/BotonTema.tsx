import { useState } from "react";
import "./BotonTema.css";

const obtenerTemaInicial = (): "claro" | "oscuro" => {
  const guardado = localStorage.getItem("tema");
  if (guardado === "oscuro" || guardado === "claro") return guardado;
  return "claro";
};

export const BotonTema = () => {
  const [tema, setTema] = useState<"claro" | "oscuro">(() => {
    const inicial = obtenerTemaInicial();
    if (inicial === "oscuro") {
      document.documentElement.setAttribute("data-tema", "oscuro");
    }
    return inicial;
  });

  const alternar = () => {
    const nuevo = tema === "claro" ? "oscuro" : "claro";
    setTema(nuevo);
    localStorage.setItem("tema", nuevo);
    if (nuevo === "oscuro") {
      document.documentElement.setAttribute("data-tema", "oscuro");
    } else {
      document.documentElement.removeAttribute("data-tema");
    }
  };

  return (
    <button className="boton-tema" onClick={alternar} type="button">
      {tema === "claro" ? "Modo oscuro" : "Modo claro"}
    </button>
  );
};
