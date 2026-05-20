import { useState } from "react";
import { NavLink } from "react-router-dom";
import { BotonTema } from "../BotonTema";
import "./NavBar.css";

export const NavBar = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <nav className="navbar">
      <div className="navbar__contenedor">
        <NavLink to="/" className="navbar__logo" onClick={cerrarMenu}>
          Conteo Ciudadano
        </NavLink>

        <button
          type="button"
          className={`navbar__hamburguesa ${menuAbierto ? "navbar__hamburguesa--abierto" : ""}`}
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label="Menu de navegacion"
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`navbar__menu ${menuAbierto ? "navbar__menu--abierto" : ""}`}>
          <NavLink to="/" className="navbar__enlace" onClick={cerrarMenu}>
            Inicio
          </NavLink>
          <NavLink to="/login" className="navbar__enlace" onClick={cerrarMenu}>
            Jurados
          </NavLink>
          <NavLink to="/resultados" className="navbar__enlace" onClick={cerrarMenu}>
            Resultados
          </NavLink>
          <div className="navbar__tema">
            <BotonTema />
          </div>
        </div>
      </div>
    </nav>
  );
};
