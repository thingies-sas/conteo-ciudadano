import "./App.css";
import { BotonTema, Seleccion } from "./Components";

function App() {
  return (
    <div className="app">
      <header className="app__header">
        <BotonTema />
      </header>
      <main>
        <Seleccion />
      </main>
    </div>
  );
}

export default App;
