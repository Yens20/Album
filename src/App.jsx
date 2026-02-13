import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Detalle from "./Pages/Detalles";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/jugador/:id" element={<Detalle />} />
    </Routes>
  );
}

export default App;

