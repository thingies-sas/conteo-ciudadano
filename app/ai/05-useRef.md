# Skill: useRef

## Concepto
Crea una referencia mutable que persiste durante todo el ciclo de vida del componente SIN causar re-renders.

## Dos usos principales
1. **Valor mutable sin re-render** - como un marcador de libro
2. **Referencia a elementos del DOM** - para manipulacion directa

## Regla clave
- `useState` = cosas externas al componente (lo que el usuario ve)
- `useRef` = cosas internas al componente (lo que no necesita re-render)

## Patron 1: Valor mutable (BookReader)
```tsx
export const BookReader = () => {
  const currentPageRef = useRef<number>(1);
  const [currentPage, setCurrentPage] = useState(1);

  const nextPage = () => {
    currentPageRef.current += 1; // NO causa re-render
    console.log(`Page: ${currentPageRef.current}`);
  };

  const goToPage = (page: number) => {
    currentPageRef.current = page;
    setCurrentPage(page); // ESTO si causa re-render y actualiza todo
  };

  return (
    <div>
      <p>Ref (no se ve sin re-render): {currentPageRef.current}</p>
      <p>State (se actualiza): {currentPage}</p>
    </div>
  );
};
```

## Patron 2: Referencia al DOM (FocusInput)
```tsx
export const FocusInput = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleButtonClick = () => {
    if (!inputRef.current) return;
    inputRef.current.focus(); // Manipulacion directa del DOM
  };

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Write here..." />
      <button onClick={handleButtonClick}>Focus input</button>
    </div>
  );
};
```

## Acceso al valor
- Siempre via `.current`: `ref.current`
- Es un objeto mutable, React no lo rastrea
