import { useState } from "react";

function Profile() {
  const [nombre, setNombre] = useState("Jeremy");
  const [uni, setUni] = useState("Universidad César Vallejo");
  const [ciclo, setCiclo] = useState("VI");
  const [area, setArea] = useState("Derecho Civil");

  return (
    <section>
      <h2>Perfil del usuario</h2>
      <p>Configura tus datos básicos.</p>

      <div style={{ maxWidth: 420, marginTop: "1rem" }}>
        <label>
          Nombre:
          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            style={{ display: "block", width: "100%", marginTop: 4, marginBottom: 8 }}
          />
        </label>

        <label>
          Universidad:
          <input
            value={uni}
            onChange={(e) => setUni(e.target.value)}
            style={{ display: "block", width: "100%", marginTop: 4, marginBottom: 8 }}
          />
        </label>

        <label>
          Ciclo:
          <input
            value={ciclo}
            onChange={(e) => setCiclo(e.target.value)}
            style={{ display: "block", width: "100%", marginTop: 4, marginBottom: 8 }}
          />
        </label>

        <label>
          Área de interés:
          <input
            value={area}
            onChange={(e) => setArea(e.target.value)}
            style={{ display: "block", width: "100%", marginTop: 4, marginBottom: 8 }}
          />
        </label>
      </div>
    </section>
  );
}

export default Profile;
