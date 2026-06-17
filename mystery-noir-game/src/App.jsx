import { Routes, Route } from "react-router-dom";
import FilmGrain from "./Components/FilmGrain";
import Home from "./pages/Home";
import Game from "./pages/Game";

function App() {
  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a" }}>
      <FilmGrain />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game" element={<Game />} />
      </Routes>
    </div>
  );
}

export default App;