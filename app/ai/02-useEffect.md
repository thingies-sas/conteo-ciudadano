# Skill: useEffect

## Concepto
Hook para sincronizar con sistemas externos (APIs, DOM, timers). NO es para manejar estado interno.

## Usos correctos
- Comunicarse con una API (fetch)
- Sincronizar con entidades externas
- Operaciones asincronas
- Suscripciones a eventos

## Usos INCORRECTOS
- Manejar estado derivado (usa useMemo)
- Transformar datos para renderizar

## Estructura
```tsx
useEffect(() => {
  // Logica que se ejecuta:
  // 1. Cuando se monta el componente
  // 2. Cuando cambian las dependencias

  return () => {
    // Cleanup: se ejecuta al desmontar o antes de re-ejecutar
  };
}, [/* dependencias */]);
```

## Patron: Fetch de datos
```tsx
const [data, setData] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

const fetchData = async () => {
  setLoading(true);
  try {
    const response = await fetch("https://api.example.com/data");
    if (!response.ok) throw new Error("Error fetching data");
    const jsonData = await response.json();
    setData(jsonData);
  } catch (e) {
    setError(e as string);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchData();
}, []); // Array vacio = solo al montar
```

## Dependencias
- `[]` vacio: solo se ejecuta al montar
- `[valor]`: se ejecuta cuando `valor` cambia
- Si fetchData usa estado internamente, NO es necesario poner ese estado en las dependencias (evita bucles)
