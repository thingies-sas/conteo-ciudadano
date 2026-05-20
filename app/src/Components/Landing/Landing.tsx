import { Link } from "react-router-dom";
import capitolioBandera from "../../assets/capitolio-bandera.jpg";
import capitolioPlaza from "../../assets/capitolio-plaza.jpg";
import capitolioFrontal from "../../assets/capitolio-frontal.jpg";
import "./Landing.css";

export const Landing = () => {
  return (
    <div className="landing">
      <section
        className="landing__hero"
        style={{ backgroundImage: `url(${capitolioBandera})` }}
      >
        <div className="landing__hero-overlay">
          <h1 className="landing__titulo">Conteo Ciudadano</h1>
          <p className="landing__lema">
            Transparencia electoral en manos del pueblo
          </p>
          <Link to="/login" className="landing__cta">
            Comenzar
          </Link>
        </div>
      </section>

      <section className="landing__seccion">
        <h2 className="landing__seccion-titulo">Que es Conteo Ciudadano?</h2>
        <p className="landing__texto">
          Es un sistema descentralizado e independiente de reporte electoral.
          Permite a los jurados de votacion registrar de forma segura los
          resultados de sus mesas, y a cualquier ciudadano consultar esos
          resultados en tiempo real.
        </p>
      </section>

      <section className="landing__seccion">
        <h2 className="landing__seccion-titulo">Para que sirve?</h2>
        <div className="landing__grid">
          <div className="landing__tarjeta">
            <h3 className="landing__tarjeta-titulo">Verificacion</h3>
            <p className="landing__tarjeta-texto">
              Consulta si fuiste designado como jurado de votacion para las
              elecciones, conoce tu zona, puesto y mesa asignada.
            </p>
          </div>
          <div className="landing__tarjeta">
            <h3 className="landing__tarjeta-titulo">Reporte</h3>
            <p className="landing__tarjeta-texto">
              Como jurado, podras cargar los resultados de tu mesa de forma
              segura e inmediata, creando un registro ciudadano paralelo.
            </p>
          </div>
          <Link to="/resultados" className="landing__tarjeta landing__tarjeta--link">
            <h3 className="landing__tarjeta-titulo">Consulta publica</h3>
            <p className="landing__tarjeta-texto">
              Cualquier persona puede consultar los resultados reportados por
              los jurados, mesa por mesa, en todo el pais.
            </p>
          </Link>
        </div>
      </section>

      <section className="landing__seccion landing__seccion--imagen">
        <div className="landing__imagen-contenedor">
          <img
            src={capitolioPlaza}
            alt="Plaza del Capitolio Nacional"
            className="landing__imagen"
          />
        </div>
        <div className="landing__imagen-texto">
          <h2 className="landing__seccion-titulo">Por que es necesario?</h2>
          <p className="landing__texto">
            La confianza en los procesos electorales se construye con
            transparencia. Cuando los resultados dependen de un solo sistema
            centralizado, cualquier falla, demora o irregularidad genera
            desconfianza.
          </p>
          <p className="landing__texto" style={{ marginTop: "0.75rem" }}>
            Un conteo ciudadano paralelo, hecho por los mismos jurados en
            tiempo real, es la mejor garantia de que cada voto cuenta.
          </p>
        </div>
      </section>

      <section
        className="landing__seccion landing__seccion--destacada"
        style={{ backgroundImage: `url(${capitolioFrontal})` }}
      >
        <div className="landing__destacada-overlay">
          <h2 className="landing__seccion-titulo landing__seccion-titulo--claro">
            Por que debemos apoyar esta iniciativa?
          </h2>
          <p className="landing__texto landing__texto--claro">
            Como jurados, somos los primeros testigos de la voluntad del pueblo.
            Reportar los resultados de nuestra mesa no es solo un derecho, es un
            acto de responsabilidad civica. Y como ciudadanos, exigir
            transparencia no es desconfianza: es democracia en accion.
          </p>
          <p
            className="landing__texto landing__texto--claro landing__texto--destacado"
            style={{ marginTop: "1rem" }}
          >
            Cada mesa reportada es un paso hacia unas elecciones mas
            transparentes.
          </p>
          <Link to="/login" className="landing__cta landing__cta--blanco">
            Comenzar ahora
          </Link>
        </div>
      </section>

      <footer className="landing__footer">
        <p>Conteo Ciudadano - Elecciones 2026</p>
        <p>Una iniciativa ciudadana por la transparencia electoral</p>
      </footer>
    </div>
  );
};
