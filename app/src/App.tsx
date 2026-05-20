import { Routes, Route } from "react-router-dom";
import "./App.css";
import { Landing, NavBar, Resultados, Seleccion } from "./Components";

function App() {
  return (
    <div className="app">
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Seleccion />} />
          <Route path="/resultados" element={<Resultados />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
