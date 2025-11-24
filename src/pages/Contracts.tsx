import { useState } from "react";

function Contracts() {
  const [nombres, setNombres] = useState("");
  const [objeto, setObjeto] = useState("");
  const [monto, setMonto] = useState("");
  const [lugar, setLugar] = useState("Lima");
  const [texto, setTexto] = useState("");

  const generar = (e: React.FormEvent) => {
    e.preventDefault();
    const plantilla = `
CONTRATO PRIVADO

En ${lugar}, las partes: ${nombres}, acuerdan celebrar el presente contrato, con arreglo a las siguientes cláusulas:

PRIMERA: OBJETO
El presente contrato tiene por objeto ${objeto}.

SEGUNDA: PRECIO Y FORMA DE PAGO
Las partes pactan el monto de S/ ${monto} (nuevos soles), que será cancelado en la forma que ellas acuerden.

TERCERA: RESPONSABILIDADES
Cada parte se obliga a cumplir de buena fe lo pactado, de conformidad con el Código Civil peruano.

En señal de conformidad, firman las partes.

___________________________
${nombres}

`;
    setTexto(plantilla.trim());
  };

  return (
    <section>
      <h2>Generador de contrato básico</h2>
      <p>Completa los datos y obtén un borrador editable.</p>

      <form onSubmit={generar} style={{ marginTop: "1rem" }}>
        <label>
          Nombres de las partes:
          <input
            value={nombres}
            onChange={(e) => setNombres(e.target.value)}
            style={{ display: "block", width: "100%", marginTop: 4, marginBottom: 8 }}
          />
        </label>

        <label>
          Objeto del contrato:
          <input
            value={objeto}
            onChange={(e) => setObjeto(e.target.value)}
            style={{ display: "block", width: "100%", marginTop: 4, marginBottom: 8 }}
          />
        </label>

        <label>
          Monto (S/):
          <input
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            style={{ display: "block", width: "100%", marginTop: 4, marginBottom: 8 }}
          />
        </label>

        <label>
          Lugar:
          <input
            value={lugar}
            onChange={(e) => setLugar(e.target.value)}
            style={{ display: "block", width: "100%", marginTop: 4, marginBottom: 8 }}
          />
        </label>

        <button
          type="submit"
          style={{
            marginTop: "0.5rem",
            padding: "0.6rem 1.2rem",
            borderRadius: 999,
            border: "none",
            cursor: "pointer",
          }}
        >
          Generar borrador
        </button>
      </form>

      {texto && (
        <textarea
          value={texto}
          readOnly
          style={{
            marginTop: "1rem",
            width: "100%",
            height: "240px",
            fontFamily: "monospace",
            fontSize: "0.9rem",
          }}
        />
      )}
    </section>
  );
}

export default Contracts;
