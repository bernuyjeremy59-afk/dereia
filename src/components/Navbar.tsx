import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-red-600 text-white px-8 py-4 shadow-lg flex gap-8 text-lg font-medium">
      <Link to="/" className="hover:text-blue-400 transition">
        Inicio
      </Link>
      <Link to="/buscador" className="hover:text-blue-400 transition">
        Buscador
      </Link>
      <Link to="/examenes" className="hover:text-blue-400 transition">
        Simulacros
      </Link>
      <Link to="/contratos" className="hover:text-blue-400 transition">
        Contratos
      </Link>
      <Link to="/chat" className="hover:text-blue-400 transition">
        Chat Dere.IA
      </Link>
      <Link to="/perfil" className="hover:text-blue-400 transition">
        Perfil
      </Link>
    </nav>
  );
}

export default Navbar;
