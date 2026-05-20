import { useMemo, useState } from "react";
import { useResolucionesContext } from "../../Context";
import { obtenerDepartamentos, obtenerMunicipios } from "../../services";
import "./Seleccion.css";

export const Seleccion = () => {
  const {
    resoluciones,
    departamentoSeleccionado,
    setDepartamentoSeleccionado,
    municipioSeleccionado,
    setMunicipioSeleccionado,
    zonas,
    cargandoPdf,
    errorPdf,
    zonaSeleccionada,
    setZonaSeleccionada,
    puestoSeleccionado,
    setPuestoSeleccionado,
    mesaSeleccionada,
    setMesaSeleccionada,
    buscar,
    buscado,
    volver,
  } = useResolucionesContext();

  const departamentos = useMemo(
    () => obtenerDepartamentos(resoluciones),
    [resoluciones],
  );

  const municipios = useMemo(
    () => obtenerMunicipios(resoluciones, departamentoSeleccionado),
    [resoluciones, departamentoSeleccionado],
  );

  const puestosDeZona = useMemo(() => {
    const zona = zonas.find((z) => z.numero === zonaSeleccionada);
    return zona?.puestos ?? [];
  }, [zonas, zonaSeleccionada]);

  const mesasDePuesto = useMemo(() => {
    const puesto = puestosDeZona.find((p) => p.numero === puestoSeleccionado);
    return puesto?.mesas ?? [];
  }, [puestosDeZona, puestoSeleccionado]);

  const [documento, setDocumento] = useState("");
  const [verificado, setVerificado] = useState(false);
  const [esJurado, setEsJurado] = useState(false);

  const puedesBuscar =
    departamentoSeleccionado !== "" && municipioSeleccionado !== "";

  // Fase 2: seleccion de zona/puesto/mesa
  if (buscado) {
    if (cargandoPdf) {
      return (
        <div className="seleccion">
          <p className="seleccion__cargando">Cargando datos del PDF...</p>
        </div>
      );
    }

    if (errorPdf) {
      return (
        <div className="seleccion">
          <div className="seleccion__card">
            <p className="seleccion__error">
              Error al cargar el PDF: {errorPdf.message}
            </p>
            <button type="button" onClick={volver}>
              Volver
            </button>
          </div>
        </div>
      );
    }

    if (zonas.length === 0) {
      return (
        <div className="seleccion">
          <div className="seleccion__card">
            <p className="seleccion__no-encontrado">
              No se encontraron zonas en el PDF
            </p>
            <button type="button" onClick={volver} style={{ marginTop: "1rem" }}>
              Volver
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="seleccion">
        <h1 className="seleccion__titulo">Conteo Ciudadano</h1>
        <p className="seleccion__subtitulo">
          {municipioSeleccionado}, {departamentoSeleccionado}
        </p>
        <p className="seleccion__paso">Paso 2 de 2</p>

        <div className="seleccion__card">
          <div className="seleccion__formulario">
            <label htmlFor="zona">Zona</label>
            <select
              id="zona"
              value={zonaSeleccionada}
              onChange={(e) => setZonaSeleccionada(e.target.value)}
            >
              <option value="">Seleccione zona</option>
              {zonas.map((z) => (
                <option key={z.numero} value={z.numero}>
                  Zona {z.numero}
                </option>
              ))}
            </select>

            <label htmlFor="puesto">Puesto</label>
            <select
              id="puesto"
              value={puestoSeleccionado}
              onChange={(e) => setPuestoSeleccionado(e.target.value)}
              disabled={zonaSeleccionada === ""}
            >
              <option value="">Seleccione puesto</option>
              {puestosDeZona.map((p) => (
                <option key={p.numero} value={p.numero}>
                  {p.numero} - {p.nombre}
                </option>
              ))}
            </select>

            <label htmlFor="mesa">Mesa</label>
            <select
              id="mesa"
              value={mesaSeleccionada}
              onChange={(e) => setMesaSeleccionada(e.target.value)}
              disabled={puestoSeleccionado === ""}
            >
              <option value="">Seleccione mesa</option>
              {mesasDePuesto.map((m) => (
                <option key={m.numero} value={String(m.numero)}>
                  Mesa {m.numero}
                </option>
              ))}
            </select>

            {mesaSeleccionada !== "" && (
              <>
                <label htmlFor="documento">Numero de documento</label>
                <input
                  id="documento"
                  type="text"
                  inputMode="numeric"
                  placeholder="Ingrese su numero de documento"
                  value={documento}
                  onChange={(e) => {
                    setDocumento(e.target.value.replace(/\D/g, ""));
                    setVerificado(false);
                  }}
                />
                <button
                  type="button"
                  disabled={documento.length < 5}
                  onClick={() => {
                    const mesa = mesasDePuesto.find(
                      (m) => String(m.numero) === mesaSeleccionada,
                    );
                    const encontrado =
                      mesa?.documentos.includes(documento) ?? false;
                    setEsJurado(encontrado);
                    setVerificado(true);
                  }}
                >
                  Verificar
                </button>
              </>
            )}
          </div>

          {verificado && (
            <div
              className={`seleccion__resultado ${esJurado ? "seleccion__resultado--exito" : "seleccion__resultado--error"}`}
            >
              {esJurado ? (
                <p className="seleccion__encontrado">
                  Eres jurado de la <strong>Mesa {mesaSeleccionada}</strong>,
                  Puesto <strong>{puestoSeleccionado}</strong>, Zona{" "}
                  <strong>{zonaSeleccionada}</strong>
                </p>
              ) : (
                <p className="seleccion__no-encontrado">
                  No se encontro tu documento en esta mesa
                </p>
              )}
            </div>
          )}
        </div>

        <button type="button" onClick={volver} className="seleccion__volver">
          Volver
        </button>
      </div>
    );
  }

  // Fase 1: seleccion de departamento/municipio
  return (
    <div className="seleccion">
      <h1 className="seleccion__titulo">Conteo Ciudadano</h1>
      <p className="seleccion__subtitulo">
        Consulta las resoluciones de jurados electorales
      </p>
      <p className="seleccion__paso">Paso 1 de 2</p>

      <div className="seleccion__card">
        <div className="seleccion__formulario">
          <label htmlFor="departamento">Departamento</label>
          <select
            id="departamento"
            value={departamentoSeleccionado}
            onChange={(e) => setDepartamentoSeleccionado(e.target.value)}
          >
            <option value="">Seleccione departamento</option>
            {departamentos.map((dep) => (
              <option key={dep} value={dep}>
                {dep}
              </option>
            ))}
          </select>

          <label htmlFor="municipio">Municipio</label>
          <select
            id="municipio"
            value={municipioSeleccionado}
            onChange={(e) => setMunicipioSeleccionado(e.target.value)}
            disabled={departamentoSeleccionado === ""}
          >
            <option value="">Seleccione municipio</option>
            {municipios.map((mun) => (
              <option key={mun} value={mun}>
                {mun}
              </option>
            ))}
          </select>

          <button type="button" onClick={buscar} disabled={!puedesBuscar}>
            Buscar
          </button>
        </div>
      </div>
    </div>
  );
};
