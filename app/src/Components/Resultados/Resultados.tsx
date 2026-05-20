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

  // Por ahora todos en 0, cuando haya datos reales se calculara
  const votosMap = useMemo(() => {
    const map = new Map<number, number>();
    eleccion?.candidatos.forEach((c) => map.set(c.posicion, 0));
    return map;
  }, [eleccion]);

  const votoBlanco = 0;

  const totalVotos = useMemo(() => {
    let sum = 0;
    votosMap.forEach((v) => (sum += v));
    return sum + votoBlanco;
  }, [votosMap, votoBlanco]);

  // Candidatos ordenados por votos (mayor a menor)
  const candidatosOrdenados = useMemo(() => {
    if (!eleccion) return [];
    return [...eleccion.candidatos].sort((a, b) => {
      const votosA = votosMap.get(a.posicion) ?? 0;
      const votosB = votosMap.get(b.posicion) ?? 0;
      return votosB - votosA;
    });
  }, [eleccion, votosMap]);

  const mesasReportadas = 0;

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
        <div className="resultados__card resultados__card--selector">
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
          <>
            <div className="resultados__stats">
              <div className="resultados__stat">
                <span className="resultados__stat-numero">
                  {totalVotos.toLocaleString()}
                </span>
                <span className="resultados__stat-label">Votos totales</span>
              </div>
              <div className="resultados__stat">
                <span className="resultados__stat-numero">
                  {mesasReportadas}
                </span>
                <span className="resultados__stat-label">
                  Mesas reportadas
                </span>
              </div>
              <div className="resultados__stat">
                <span className="resultados__stat-numero">
                  {eleccion.candidatos.length}
                </span>
                <span className="resultados__stat-label">Candidatos</span>
              </div>
            </div>

            <div className="resultados__dashboard">
              {/* Grafico de barras - ordenado por votos */}
              <div className="resultados__card resultados__card--grafico">
                <div className="resultados__tabla-header">
                  <h2 className="resultados__tabla-titulo">
                    {eleccion.nombre}
                  </h2>
                  <p className="resultados__tabla-fecha">{eleccion.fecha}</p>
                </div>

                <div className="resultados__barras">
                  {candidatosOrdenados.map((c) => {
                    const votos = votosMap.get(c.posicion) ?? 0;
                    const porcentaje =
                      totalVotos > 0
                        ? Math.round((votos / totalVotos) * 100)
                        : 0;
                    return (
                      <div
                        key={c.posicion}
                        className="resultados__barra-fila"
                      >
                        <div className="resultados__barra-info">
                          <span className="resultados__barra-nombre">
                            {c.nombre.split(" ").slice(0, 2).join(" ")}
                          </span>
                          <span className="resultados__barra-votos">
                            {porcentaje}% &middot; {votos.toLocaleString()}{" "}
                            votos
                          </span>
                        </div>
                        <div className="resultados__barra-contenedor">
                          <div
                            className="resultados__barra-relleno"
                            style={{ width: `${porcentaje}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                  <div className="resultados__barra-fila resultados__barra-fila--blanco">
                    <div className="resultados__barra-info">
                      <span className="resultados__barra-nombre">
                        Voto en blanco
                      </span>
                      <span className="resultados__barra-votos">
                        {totalVotos > 0
                          ? Math.round((votoBlanco / totalVotos) * 100)
                          : 0}
                        % &middot; {votoBlanco.toLocaleString()} votos
                      </span>
                    </div>
                    <div className="resultados__barra-contenedor">
                      <div
                        className="resultados__barra-relleno resultados__barra-relleno--blanco"
                        style={{
                          width: `${totalVotos > 0 ? Math.round((votoBlanco / totalVotos) * 100) : 0}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Lista detallada - ordenada por votos */}
              <div className="resultados__card resultados__card--detalle">
                <div className="resultados__tabla-header">
                  <h2 className="resultados__tabla-titulo">
                    Detalle por candidato
                  </h2>
                </div>

                <div className="resultados__lista">
                  {candidatosOrdenados.map((c) => {
                    const votos = votosMap.get(c.posicion) ?? 0;
                    return (
                      <div key={c.posicion} className="resultados__candidato">
                        <div className="resultados__candidato-info">
                          <p className="resultados__candidato-nombre">
                            {c.nombre}
                          </p>
                          <p className="resultados__candidato-vice">
                            {c.vicepresidente}
                          </p>
                          <p className="resultados__candidato-partido">
                            {c.partido}
                          </p>
                        </div>
                        <div className="resultados__candidato-votos">
                          <span className="resultados__votos-numero">
                            {votos.toLocaleString()}
                          </span>
                          <span className="resultados__votos-label">votos</span>
                        </div>
                      </div>
                    );
                  })}

                  <div className="resultados__candidato resultados__candidato--blanco">
                    <div className="resultados__candidato-info">
                      <p className="resultados__candidato-nombre">
                        Voto en blanco
                      </p>
                    </div>
                    <div className="resultados__candidato-votos">
                      <span className="resultados__votos-numero">
                        {votoBlanco.toLocaleString()}
                      </span>
                      <span className="resultados__votos-label">votos</span>
                    </div>
                  </div>
                </div>

                <div className="resultados__total">
                  <span>Total de votos reportados</span>
                  <strong>{totalVotos.toLocaleString()}</strong>
                </div>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
};
