import { useState } from "react";

const mockResults = [
  {
    titulo: "Art. 1969 – Responsabilidad extracontractual (Código Civil peruano)",
    resumen:
      "Establece que quien causa un daño a otro por dolo o culpa está obligado a indemnizarlo.",
  },
  {
    titulo: "Art. 1985 – Daño moral",
    resumen:
      "Regula la indemnización por lesión a sentimientos, afectos, honor u otros bienes inmateriales.",
  },
];

function Search() {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
  };

  return (
    <section>
      <h2>Buscador jurídico</h2>
      <p>Escribe un artículo, tema o palabra clave.</p>

      <form onSubmit={handleSearch} style={{ marginTop: "1rem", marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Ej: responsabilidad civil, art. 1969..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            width: "100%",
            padding: "0.6rem 0.8rem",
            borderRadius: 10,
            border: "1px solid #ccc",
          }}
        />
      </form>

      {!searched && <p style={{ color: "#666" }}>Escribe algo y presiona Enter.</p>}

      {searched && (
        <div style={{ marginTop: "1rem" }}>
          <h3>Resultados (demostración)</h3>
          {mockResults.map((r, i) => (
            <div
              key={i}
              style={{
                border: "1px solid #eee",
                padding: "0.8rem",
                borderRadius: 10,
                marginTop: "0.6rem",
              }}
            >
              <strong>{r.titulo}</strong>
              <p>{r.resumen}</p>
            </div>
          ))}
          <p style={{ fontSize: "0.85rem", color: "#999", marginTop: "0.5rem" }}>
            Más adelante aquí se conectará la base de datos real / IA legal.
          </p>
        </div>
      )}
    </section>
  );
}

export default Search;
