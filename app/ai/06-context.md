# Skill: Context API

## Concepto
Herramienta para pasar datos a traves de la jerarquia de componentes sin prop drilling.

## Cuando usar Context
- Compartir informacion entre componentes HERMANOS
- Datos globales (tema, auth, idioma)

## Cuando NO usar Context
- Pasar datos de padre a hijo directo -> usar Composition Pattern

## Estructura (3 archivos)

### 1. Context + Hook (ContextName.Context.ts)
```tsx
import { createContext, useContext } from "react";

interface GlobalContextType {
  value: number;
  setValue: React.Dispatch<React.SetStateAction<number>>;
}

export const GlobalContext = createContext<GlobalContextType>({
  value: 0,
  setValue: () => {},
});

export const useGlobalContext = () => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error("useGlobalContext must be used within a GlobalProvider");
  }
  return context;
};
```

### 2. Provider (ContextName.Provider.tsx)
```tsx
import { ReactNode, useState } from "react";
import { GlobalContext } from "./Global.Context";

const EmptyGlobalState: number = 0;

interface GlobalProps {
  children: ReactNode;
}

export const GlobalProvider = ({ children }: GlobalProps) => {
  const [value, setValue] = useState<number>(EmptyGlobalState);

  return (
    <GlobalContext.Provider value={{ value, setValue }}>
      {children}
    </GlobalContext.Provider>
  );
};
```

### 3. Barrel export (index.ts)
```tsx
export * from "./Global.Context";
export * from "./Global.Provider";
```

## Uso
```tsx
// En main.tsx o App.tsx - envolver con Provider
<GlobalProvider>
  <App />
</GlobalProvider>

// En cualquier componente hijo - consumir con hook
const { value, setValue } = useGlobalContext();
```

## Alternativas para estado global mas complejo
- Redux, MobX, Recoil, Zustand
- Depende de la complejidad y cantidad de estado compartido
