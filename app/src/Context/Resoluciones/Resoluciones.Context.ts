import { createContext, useContext } from "react";
import type { Resolucion, Zona } from "../../Models";

interface ResolucionesContextType {
  resoluciones: Resolucion[];
  departamentoSeleccionado: string;
  setDepartamentoSeleccionado: React.Dispatch<React.SetStateAction<string>>;
  municipioSeleccionado: string;
  setMunicipioSeleccionado: React.Dispatch<React.SetStateAction<string>>;
  zonas: Zona[];
  cargandoPdf: boolean;
  errorPdf: Error | null;
  zonaSeleccionada: string;
  setZonaSeleccionada: React.Dispatch<React.SetStateAction<string>>;
  puestoSeleccionado: string;
  setPuestoSeleccionado: React.Dispatch<React.SetStateAction<string>>;
  mesaSeleccionada: string;
  setMesaSeleccionada: React.Dispatch<React.SetStateAction<string>>;
  buscar: () => void;
  urlsPdf: string[];
  buscado: boolean;
  volver: () => void;
}

export const ResolucionesContext = createContext<ResolucionesContextType>({
  resoluciones: [],
  departamentoSeleccionado: "",
  setDepartamentoSeleccionado: () => {},
  municipioSeleccionado: "",
  setMunicipioSeleccionado: () => {},
  zonas: [],
  cargandoPdf: false,
  errorPdf: null,
  zonaSeleccionada: "",
  setZonaSeleccionada: () => {},
  puestoSeleccionado: "",
  setPuestoSeleccionado: () => {},
  mesaSeleccionada: "",
  setMesaSeleccionada: () => {},
  buscar: () => {},
  urlsPdf: [],
  buscado: false,
  volver: () => {},
});

export const useResolucionesContext = () => {
  const context = useContext(ResolucionesContext);
  if (!context) {
    throw new Error(
      "useResolucionesContext debe usarse dentro de ResolucionesProvider",
    );
  }
  return context;
};
