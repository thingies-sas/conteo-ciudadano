# Skill: Custom Hooks

## Concepto
Funciones reutilizables que encapsulan logica con hooks de React. Siempre empiezan con `use`.

## Patron: useFetch generico
```tsx
import { useEffect, useState } from "react";

type Data<T> = T | null;
type ErrorType = Error | null;

interface Params<T> {
  data: Data<T>;
  loading: boolean;
  error: ErrorType;
}

export const useFetch = <T>(url: string): Params<T> => {
  const [data, setData] = useState<Data<T>>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ErrorType>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    const fetchData = async () => {
      try {
        const response = await fetch(url, controller);
        if (!response.ok) throw new Error("Error en la peticion");
        const jsonData = await response.json();
        setData(jsonData);
        setError(null);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();

    return () => {
      controller.abort(); // Cancela fetch al desmontar
    };
  }, [url]);

  return { data, loading, error };
};
```

## Uso con tipos genericos
```tsx
interface UserData {
  name: string;
  lastName: string;
  age: number;
}

function App() {
  const { data, loading, error } = useFetch<UserData>("https://api.example.com/data");

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  return <div>{JSON.stringify(data)}</div>;
}
```

## Buenas practicas
- Generico `<T>` para que sirva con cualquier tipo de dato
- AbortController para cancelar peticiones al desmontar componente
- Retornar objeto con data, loading, error (patron estandar)
- Barrel export en `Hooks/index.ts`
