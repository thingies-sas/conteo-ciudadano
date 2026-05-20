import * as pdfjs from "pdfjs-dist";
import type { Zona, Puesto, Mesa } from "../Models";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.mjs",
  import.meta.url,
).toString();

const REGEX_ZONA = /^ZONA\s+(\d+)/;
const REGEX_PUESTO = /^Puesto:\s*(\d+)\s*-\s*(.+)/;
const REGEX_DIRECCION = /^Direcci[oó]n:\s*(.+)/;
const REGEX_MESA = /^MESA:\s*(\d+)/;
// Captura numeros de documento: 5-12 digitos al inicio de la linea
const REGEX_DOCUMENTO = /\b(\d{5,12})\b/g;

const extraerTexto = async (url: string): Promise<string[]> => {
  const pdf = await pdfjs.getDocument(url).promise;
  const lineas: string[] = [];

  for (let i = 1; i <= pdf.numPages; i++) {
    const pagina = await pdf.getPage(i);
    const contenido = await pagina.getTextContent();
    let lineaActual = "";
    let yAnterior: number | null = null;

    for (const item of contenido.items) {
      if (!("str" in item)) continue;
      const y = Math.round(item.transform[5]);
      if (yAnterior !== null && Math.abs(y - yAnterior) > 5) {
        if (lineaActual.trim()) lineas.push(lineaActual.trim());
        lineaActual = "";
      }
      lineaActual += item.str + " ";
      yAnterior = y;
    }
    if (lineaActual.trim()) lineas.push(lineaActual.trim());
  }

  return lineas;
};

const esLineaJurado = (linea: string): boolean => {
  // Lineas de jurados contienen cedula + nombre + cargo (PRES./VICE./VOCAL/REM.)
  return /^\d{5,12}\s+[A-ZÁÉÍÓÚÑ]/.test(linea);
};

const extraerDocumentos = (linea: string): string[] => {
  const docs: string[] = [];
  let match;
  REGEX_DOCUMENTO.lastIndex = 0;
  while ((match = REGEX_DOCUMENTO.exec(linea)) !== null) {
    docs.push(match[1]);
  }
  return docs;
};

export const parsearPdf = async (url: string): Promise<Zona[]> => {
  const lineas = await extraerTexto(url);
  const zonas: Zona[] = [];

  let zonaActual: Zona | null = null;
  let puestoActual: Puesto | null = null;
  let mesaActual: Mesa | null = null;

  for (const linea of lineas) {
    const matchZona = linea.match(REGEX_ZONA);
    if (matchZona) {
      const numZona = matchZona[1];
      const restoDespuesZona = linea.substring(matchZona[0].length).trim();
      const matchPuestoEnLinea = restoDespuesZona.match(REGEX_PUESTO);

      const existente = zonas.find((z) => z.numero === numZona);
      if (existente) {
        zonaActual = existente;
      } else {
        zonaActual = { numero: numZona, puestos: [] };
        zonas.push(zonaActual);
      }

      if (matchPuestoEnLinea) {
        puestoActual = {
          numero: matchPuestoEnLinea[1],
          nombre: matchPuestoEnLinea[2].trim(),
          direccion: "",
          mesas: [],
        };
        zonaActual.puestos.push(puestoActual);
        mesaActual = null;
      }
      continue;
    }

    const matchPuesto = linea.match(REGEX_PUESTO);
    if (matchPuesto && zonaActual) {
      puestoActual = {
        numero: matchPuesto[1],
        nombre: matchPuesto[2].trim(),
        direccion: "",
        mesas: [],
      };
      zonaActual.puestos.push(puestoActual);
      mesaActual = null;
      continue;
    }

    const matchDireccion = linea.match(REGEX_DIRECCION);
    if (matchDireccion && puestoActual) {
      puestoActual.direccion = matchDireccion[1].trim();
      continue;
    }

    const matchMesa = linea.match(REGEX_MESA);
    if (matchMesa && puestoActual) {
      mesaActual = {
        numero: parseInt(matchMesa[1], 10),
        documentos: [],
      };
      puestoActual.mesas.push(mesaActual);
      continue;
    }

    // Capturar documentos de jurados
    if (mesaActual && esLineaJurado(linea)) {
      const docs = extraerDocumentos(linea);
      mesaActual.documentos.push(...docs);
    }
  }

  return zonas;
};

export const parsearMultiplesPdfs = async (
  urls: string[],
): Promise<Zona[]> => {
  const resultados = await Promise.all(urls.map(parsearPdf));
  const zonasMap = new Map<string, Zona>();

  for (const zonas of resultados) {
    for (const zona of zonas) {
      const existente = zonasMap.get(zona.numero);
      if (existente) {
        existente.puestos.push(...zona.puestos);
      } else {
        zonasMap.set(zona.numero, { ...zona });
      }
    }
  }

  return [...zonasMap.values()].sort((a, b) =>
    a.numero.localeCompare(b.numero, undefined, { numeric: true }),
  );
};
