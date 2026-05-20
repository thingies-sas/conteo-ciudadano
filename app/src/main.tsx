import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { ResolucionesProvider } from "./Context";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ResolucionesProvider>
      <App />
    </ResolucionesProvider>
  </StrictMode>,
);
