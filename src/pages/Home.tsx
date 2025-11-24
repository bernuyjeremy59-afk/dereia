import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="main home">

      {/* HERO PRINCIPAL */}
      <section className="hero hero-colored">
        {/* Texto principal */}
        <div className="hero-text">
          <div className="badge badge-hot">Beta • 2025</div>

          <h1 className="hero-title">
            Bienvenido a <span className="hero-highlight">Dere.IA ⚖️</span>
          </h1>

          <p className="hero-subtitle">
            Tu asistente jurídico universitario para estudiar, investigar y
            redactar <strong className="hero-keyword">documentos legales</strong> 
            con más claridad, menos estrés y un toque de inteligencia artificial.
          </p>

          {/* Botones */}
          <div className="hero-actions">
            <Link to="/chat">
              <button className="button-primary button-glow">
                🚀 Probar Chat Dere.IA
              </button>
            </Link>

            <Link to="/examenes">
              <button className="button-ghost button-ghost-colored">
                📝 Ir a simulacros
              </button>
            </Link>
          </div>

          {/* Beneficios */}
          <ul className="hero-list">
            <li>✅ Organiza ideas para trabajos, demandas y exposiciones.</li>
            <li>⚡ Genera borradores de contratos en cuestión de segundos.</li>
            <li>🎯 Practica preguntas tipo examen y mejora tus notas.</li>
          </ul>
        </div>

        {/* TARJETAS LATERALES */}
        <div className="hero-panel">
          <div className="mini-card mini-card-gradient">
            <p className="mini-title">Próximo examen</p>
            <p className="mini-body">Derecho Civil – Obligaciones</p>
            <span className="mini-tag mini-tag-danger">
              Simulacro recomendado
            </span>
          </div>

          <div className="mini-card mini-card-gradient-green">
            <p className="mini-title">Documento en progreso</p>
            <p className="mini-body">Contrato de prestación de servicios</p>
            <span className="mini-tag mini-tag-green">
              ✅ Listo para revisar
            </span>
          </div>
        </div>
      </section>

      {/* SECCIÓN "QUÉ PUEDES HACER" */}
      <section className="features">
        <h2>¿Qué puedes hacer con Dere.IA?</h2>

        <div className="card-grid">
          <Link to="/buscador">
            <div className="card card-colored">
              <h3>🔍 Buscador jurídico</h3>
              <p>Encuentra artículos, normas y conceptos clave del Derecho.</p>
            </div>
          </Link>

          <Link to="/examenes">
            <div className="card card-colored">
              <h3>📝 Simulacros</h3>
              <p>Practica exámenes por curso y mide tu nivel en tiempo real.</p>
            </div>
          </Link>

          <Link to="/contratos">
            <div className="card card-colored">
              <h3>📄 Generador de contratos</h3>
              <p>Crea borradores de contratos listos para pulir con tu docente.</p>
            </div>
          </Link>

          <Link to="/chat">
            <div className="card card-colored">
              <h3>🤖 Chat Dere.IA</h3>
              <p>Resuelve dudas rápidas y organiza tus argumentos jurídicos.</p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
