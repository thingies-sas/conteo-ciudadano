import { useMemo, useState } from "react";
import capitolioPlaza from "../../assets/capitolio-plaza.jpg";
import { ELECCIONES } from "../../Context";
import "./Resultados.css";

export const Resultados = () => {
  const [eleccionId, setEleccionId] = useState("");

  const eleccion = useMemo(
    () => ELECCIONES.find((e) => e.id === eleccionId),
    [eleccionId],
  );

  return (
    <div className="resultados">
      <section
        className="resultados__hero"
        style={{ backgroundImage: `url(${capitolioPlaza})` }}
      >
        <div className="resultados__hero-overlay">
          <h1 className="resultados__titulo">Resultados de Votaciones</h1>
          <p className="resultados__subtitulo">
            Consulta los resultados reportados por jurados ciudadanos
          </p>
        </div>
      </section>

      <section className="resultados__contenido">
        <div className="resultados__card">
          <label htmlFor="eleccion" className="resultados__label">
            Seleccione la eleccion
          </label>
          <select
            id="eleccion"
            value={eleccionId}
            onChange={(e) => setEleccionId(e.target.value)}
          >
            <option value="">Seleccione una eleccion</option>
            {ELECCIONES.map((e) => (
              <option key={e.id} value={e.id}>
                {e.nombre}
              </option>
            ))}
          </select>
        </div>

        {eleccion && (
          <div className="resultados__card resultados__card--tabla">
            <div className="resultados__tabla-header">
              <h2 className="resultados__tabla-titulo">{eleccion.nombre}</h2>
              <p className="resultados__tabla-fecha">{eleccion.fecha}</p>
            </div>

            <div className="resultados__lista">
              {eleccion.candidatos.map((c) => (
                <div key={c.posicion} className="resultados__candidato">
                  <div className="resultados__candidato-pos">
                    {c.posicion}
                  </div>
                  <div className="resultados__candidato-info">
                    <p className="resultados__candidato-nombre">{c.nombre}</p>
                    <p className="resultados__candidato-vice">{c.vicepresidente}</p>
                    <p className="resultados__candidato-partido">{c.partido}</p>
                  </div>
                  <div className="resultados__candidato-votos">
                    <span className="resultados__votos-numero">0</span>
                    <span className="resultados__votos-label">votos</span>
                  </div>
                </div>
              ))}

              <div className="resultados__candidato resultados__candidato--blanco">
                <div className="resultados__candidato-pos">
                  &mdash;
                </div>
                <div className="resultados__candidato-info">
                  <p className="resultados__candidato-nombre">Voto en blanco</p>
                </div>
                <div className="resultados__candidato-votos">
                  <span className="resultados__votos-numero">0</span>
                  <span className="resultados__votos-label">votos</span>
                </div>
              </div>
            </div>

            <div className="resultados__total">
              <span>Total de votos reportados</span>
              <strong>0</strong>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
