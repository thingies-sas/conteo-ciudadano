# Skill: Estructura de Proyecto React

## Stack Base
- React + TypeScript
- Vite como bundler
- CSS vanilla (archivos .css por componente)

## Estructura de carpetas
```
src/
  Components/
    ComponentName/
      ComponentName.tsx
      ComponentName.css
      index.ts          (opcional, barrel export)
    index.ts            (barrel export global)
  Context/
    ContextName.Context.ts    (createContext + custom hook)
    ContextName.Provider.tsx  (Provider component)
    index.ts
  Hooks/
    useHookName.ts
    index.ts
  Models/
    ModelName.model.ts
    index.ts
  services/
    service-name.service.ts
    index.ts
  App.tsx
  App.css
  main.tsx
  index.css
  vite-env.d.ts
```

## Convenciones
- Barrel exports (`export * from "./..."`) en cada carpeta via `index.ts`
- Componentes exportados como named exports (no default), excepto formularios custom
- Interfaces definidas en el mismo archivo del componente si son locales
- Modelos compartidos en `Models/`
- Un CSS por componente, importado directamente en el .tsx
- `main.tsx` es el entry point, envuelve `<App />` en `<StrictMode>` y providers necesarios

## Entry Point (main.tsx)
```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```
