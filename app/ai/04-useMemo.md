# Skill: useMemo

## Concepto
Memoriza (cache) el RESULTADO de una funcion costosa. Solo recalcula cuando cambian las dependencias.

## Analogia
Si ya calculaste el total de la compra y no agregaste nada nuevo, no necesitas recalcular.

## Sintaxis
```tsx
const memoizedValue = useMemo(
  () => computeExpensiveValue(deps),
  [deps]
);
```

## Patron: Lista de compras con total calculado
```tsx
interface Item {
  id: number;
  name: string;
  price: number;
}

export const ShoppingCart = () => {
  const [items, setItems] = useState<Item[]>([...]);
  const [discount, setDiscount] = useState(0);

  // Solo recalcula cuando items cambia
  const totalCost = useMemo(
    () => items.reduce((total, item) => total + item.price, 0),
    [items],
  );

  // Solo recalcula cuando totalCost o discount cambian
  const finalCost = useMemo(
    () => totalCost - discount,
    [totalCost, discount],
  );

  return (
    <div>
      <p>Total: ${totalCost.toFixed(2)}</p>
      <p>Final: ${finalCost.toFixed(2)}</p>
    </div>
  );
};
```

## Diferencia con useCallback
- `useMemo` memoriza un VALOR (resultado de una funcion)
- `useCallback` memoriza una FUNCION (la instancia misma)
- `useCallback(fn, deps)` es equivalente a `useMemo(() => fn, deps)`
