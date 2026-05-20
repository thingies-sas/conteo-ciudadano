import { useEffect, useState } from "react";
import type { Zona } from "../Models";
import { parsearMultiplesPdfs } from "../services";

interface Resultado {
  zonas: Zona[];
  cargando: boolean;
  error: Error | null;
}

export const useParsearPdf = (urls: string[]): Resultado => {
  const [zonas, setZonas] = useState<Zona[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (urls.length === 0) {
      setZonas([]);
      return;
    }

    const controller = new AbortController();
    setCargando(true);
    setError(null);

    parsearMultiplesPdfs(urls)
      .then((resultado) => {
        if (!controller.signal.aborted) {
          setZonas(resultado);
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err as Error);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [JSON.stringify(urls)]);

  return { zonas, cargando, error };
};
