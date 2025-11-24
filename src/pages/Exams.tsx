import { useState } from "react";

const preguntas = [
  {
    enunciado:
      "1. ¿Qué tipo de responsabilidad regula el artículo 1969 del Código Civil peruano?",
    opciones: [
      "Responsabilidad contractual",
      "Responsabilidad extracontractual",
      "Responsabilidad objetiva penal",
      "Responsabilidad administrativa",
    ],
    correcta: 1,
  },
  {
    enunciado:
      "2. La Constitución peruana es una norma de tipo...",
    opciones: [
      "Orgánica",
      "Ordinaria",
      "Suprema",
      "Reglamentaria",
    ],
    correcta: 2,
  },
];

function Exams() {
  const [respuestas, setRespuestas] = useState<(number | null)[]>(
    Array(preguntas.length).fill(null)
  );
  const [terminado, setTerminado] = useState(false);
  const [puntaje, setPuntaje] = useState(0);

  const marcarRespuesta = (i: number, opcion: number) => {
    const copia = [...respuestas];
    copia[i] = opcion;
    setRespuestas(copia);
  };

  const corregir = () => {
    let score = 0;
    respuestas.forEach((r, i) => {
      if (r === preguntas[i].correcta) score++;
    });
    setPuntaje(score);
    setTerminado(true);
  };

  return (
    <section>
      <h2>Simulacros de Derecho</h2>
      <p>Responde y luego presiona “Corregir”.</p>

      {preguntas.map((p, i) => (
        <div
          key={i}
          style={{
            border: "1px solid #eee",
            padding: "1rem",
            borderRadius: 10,
            marginTop: "1rem",
          }}
        >
          <p>{p.enunciado}</p>
          {p.opciones.map((op, idx) => (
            <label
              key={idx}
              style={{ display: "block", marginTop: "0.3rem", cursor: "pointer" }}
            >
              <input
                type="radio"
                name={`preg-${i}`}
                checked={respuestas[i] === idx}
                onChange={() => marcarRespuesta(i, idx)}
                style={{ marginRight: "0.4rem" }}
              />
              {op}
            </label>
          ))}
        </div>
      ))}

      <button
        onClick={corregir}
        style={{
          marginTop: "1rem",
          padding: "0.6rem 1.2rem",
          borderRadius: 999,
          border: "none",
          cursor: "pointer",
        }}
      >
        Corregir
      </button>

      {terminado && (
        <p style={{ marginTop: "0.8rem" }}>
          Puntaje: {puntaje} / {preguntas.length}
        </p>
      )}
    </section>
  );
}

export default Exams;
