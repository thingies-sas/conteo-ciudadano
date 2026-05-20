import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";
import { ResolucionesProvider } from "./Context";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ResolucionesProvider>
        <App />
      </ResolucionesProvider>
    </BrowserRouter>
  </StrictMode>,
);
