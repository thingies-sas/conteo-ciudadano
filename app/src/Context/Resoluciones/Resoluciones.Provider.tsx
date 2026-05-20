import { ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { ResolucionesContext } from "./Resoluciones.Context";
import type { Resolucion } from "../../Models";
import datosResoluciones from "./data/resoluciones.json";
import { obtenerRutas, construirUrlPdf } from "../../services";
import { useParsearPdf } from "../../Hooks";

interface Props {
  children: ReactNode;
}

export const ResolucionesProvider = ({ children }: Props) => {
  const resoluciones: Resolucion[] = datosResoluciones;
  const [departamentoSeleccionado, setDepartamentoSeleccionado] =
    useState<string>("");
  const [municipioSeleccionado, setMunicipioSeleccionado] =
    useState<string>("");
  const [buscado, setBuscado] = useState(false);
  const [zonaSeleccionada, setZonaSeleccionada] = useState<string>("");
  const [puestoSeleccionado, setPuestoSeleccionado] = useState<string>("");
  const [mesaSeleccionada, setMesaSeleccionada] = useState<string>("");

  // Construir URLs de PDF solo cuando se busca
  const urlsPdf = useMemo(() => {
    if (!buscado) return [];
    const rutas = obtenerRutas(
      resoluciones,
      departamentoSeleccionado,
      municipioSeleccionado,
    );
    return rutas.map((ruta) => construirUrlPdf(departamentoSeleccionado, ruta));
  }, [buscado, resoluciones, departamentoSeleccionado, municipioSeleccionado]);

  const { zonas, cargando: cargandoPdf, error: errorPdf } =
    useParsearPdf(urlsPdf);

  // Resetear municipio cuando cambia el departamento
  useEffect(() => {
    setMunicipioSeleccionado("");
    setBuscado(false);
  }, [departamentoSeleccionado]);

  // Resetear busqueda cuando cambia municipio
  useEffect(() => {
    setBuscado(false);
  }, [municipioSeleccionado]);

  // Resetear puesto y mesa cuando cambia zona
  useEffect(() => {
    setPuestoSeleccionado("");
    setMesaSeleccionada("");
  }, [zonaSeleccionada]);

  // Resetear mesa cuando cambia puesto
  useEffect(() => {
    setMesaSeleccionada("");
  }, [puestoSeleccionado]);

  const buscar = useCallback(() => {
    setZonaSeleccionada("");
    setPuestoSeleccionado("");
    setMesaSeleccionada("");
    setBuscado(true);
  }, []);

  const volver = useCallback(() => {
    setBuscado(false);
    setZonaSeleccionada("");
    setPuestoSeleccionado("");
    setMesaSeleccionada("");
  }, []);

  return (
    <ResolucionesContext.Provider
      value={{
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
        urlsPdf,
        buscado,
        volver,
      }}
    >
      {children}
    </ResolucionesContext.Provider>
  );
};
