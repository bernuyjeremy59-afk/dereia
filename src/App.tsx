import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Exams from "./pages/Exams";
import Contracts from "./pages/Contracts";
import Chat from "./pages/Chat";
import Profile from "./pages/Profile";

import "./App.css";  // ✅ ESTA

function App() {
  return (
    <div>
      <header className="navbar">
        <nav className="navbar-inner">
          <Link to="/">Inicio</Link>
          <Link to="/buscador">Buscador</Link>
          <Link to="/examenes">Simulacros</Link>
          <Link to="/contratos">Contratos</Link>
          <Link to="/chat">Chat Dere.IA</Link>
          <Link to="/perfil">Perfil</Link>
        </nav>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/buscador" element={<Search />} />
          <Route path="/examenes" element={<Exams />} />
          <Route path="/contratos" element={<Contracts />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/perfil" element={<Profile />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
