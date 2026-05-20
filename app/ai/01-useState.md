# Skill: useState

## Concepto
Hook para manejar estado reactivo en componentes funcionales. Cada cambio de estado causa un re-render.

## Sintaxis
```tsx
const [value, setValue] = useState<Type>(initialValue);
```

## Batching
React agrupa multiples `setState` en un solo re-render. Si necesitas el valor anterior para calcular el nuevo, usa la forma funcional:

```tsx
// MAL - todas leen el mismo valor de Count (0), resultado: 1
setCount(Count + 1); // 0 + 1
setCount(Count + 1); // 0 + 1
setCount(Count + 1); // 0 + 1

// BIEN - cada una recibe el valor actualizado, resultado: 3
setCount((prev) => prev + 1); // (0) => 1
setCount((prev) => prev + 1); // (1) => 2
setCount((prev) => prev + 1); // (2) => 3
```

## Patron: Componente con Props
```tsx
interface Props {
  label: string;
  parentMethod: () => void;
}

export const Button = ({ label, parentMethod }: Props) => {
  return (
    <button className="custom-button" onClick={parentMethod}>
      {label}
    </button>
  );
};
```

## Regla importante
- Pasar la referencia del metodo al onClick, NO crear una funcion nueva:
```tsx
// BIEN: pasa la referencia
<button onClick={parentMethod}>

// MAL: crea una nueva funcion en cada render
<button onClick={() => parentMethod()}>
```
