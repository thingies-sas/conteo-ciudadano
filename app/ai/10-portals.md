# Skill: Portals (Modales)

## Concepto
`createPortal` permite renderizar un componente fuera de la jerarquia DOM del padre. Ideal para modales, tooltips, dropdowns.

## Requisito en index.html
```html
<body>
  <div id="root"></div>
  <div id="modal"></div>  <!-- Nodo separado para portales -->
</body>
```

## Paso 1: Context del Modal (Modal/context/ModalContext.tsx)
```tsx
import { createContext, ReactNode, useContext, useState } from "react";

export const ModalContext = createContext<{
  state: boolean;
  setState: React.Dispatch<React.SetStateAction<boolean>>;
}>({
  state: false,
  setState: () => null,
});

export const ModalProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<boolean>(false);
  return (
    <ModalContext.Provider value={{ state, setState }}>
      {children}
    </ModalContext.Provider>
  );
};

export const useModalContext = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModalContext must be used within a ModalProvider");
  }
  return context;
};
```

## Paso 2: Componente Modal (Modal/Modal.tsx)
```tsx
import { ReactNode, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useModalContext } from "./context/ModalContext";

interface Props {
  children: ReactNode;
}

export const Modal = ({ children }: Props) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const { state, setState } = useModalContext();

  const closeModal = () => setState(false);
  const modalRoot = document.getElementById("modal");

  // Evitar que click dentro del modal lo cierre
  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  // Cerrar con Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setState(false);
    };
    if (state) document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [setState, state]);

  if (!state || !modalRoot) return null;

  return createPortal(
    <div className="overlay" onClick={closeModal}>
      <div className="modal" onClick={handleContentClick} ref={modalRef}>
        {children}
        <button onClick={closeModal}>Close</button>
      </div>
    </div>,
    modalRoot,
  );
};
```

## Paso 3: Uso
```tsx
// main.tsx - envolver con ModalProvider
<ModalProvider>
  <App />
</ModalProvider>

// App.tsx
const { setState } = useModalContext();

return (
  <>
    <Modal>
      <h2>Modal Title</h2>
      <p>Content here</p>
    </Modal>
    <button onClick={() => setState(true)}>Open Modal</button>
  </>
);
```

## Features del modal
- Cierra al hacer click en overlay (fuera del modal)
- Cierra con tecla Escape
- Click dentro del modal NO lo cierra (stopPropagation)
- Cleanup de event listeners en useEffect
