import type { Resolucion } from "../Models";

const URL_BASE_DOCUMENTOS =
  "/api/registraduria/electoral/2026/presidente-de-la-republica/documentos/resoluciones_jurados";

export const construirUrlPdf = (departamento: string, ruta: string): string => {
  return `${URL_BASE_DOCUMENTOS}/${encodeURIComponent(departamento)}/${encodeURIComponent(ruta)}`;
};

export const obtenerDepartamentos = (resoluciones: Resolucion[]): string[] => {
  const unicos = [...new Set(resoluciones.map((r) => r.departamento))];
  return unicos.sort();
};

export const obtenerMunicipios = (
  resoluciones: Resolucion[],
  departamento: string,
): string[] => {
  const filtrados = resoluciones.filter(
    (r) => r.departamento === departamento,
  );
  const unicos = [...new Set(filtrados.map((r) => r.municipio))];
  return unicos.sort();
};

export const obtenerRutas = (
  resoluciones: Resolucion[],
  departamento: string,
  municipio: string,
): string[] => {
  return resoluciones
    .filter((r) => r.departamento === departamento && r.municipio === municipio)
    .map((r) => r.ruta);
};
