import { useState } from "react";
import API from "../services/api";
import "../Perfil.css";

function Perfil() {

  const usuarioGuardado =
    JSON.parse(localStorage.getItem("usuario"));

  const [nombre, setNombre] =
    useState(usuarioGuardado.nombre || "");

  const [telefono, setTelefono] =
    useState(usuarioGuardado.telefono || "");

  const [password, setPassword] =
    useState("");

  const guardarCambios = () => {

    API.put(`/usuarios/${usuarioGuardado.id}`, {
      nombre,
      telefono,
      password
    })
      .then(res => {

        localStorage.setItem(
          "usuario",
          JSON.stringify(res.data)
        );

        alert("Perfil actualizado");
      })
      .catch(err => {
        console.error(err);
        alert("Error actualizando");
      });
  };

  return (
    <div className="perfil-container">

      <div className="perfil-card">

        <h2>Mi Perfil</h2>

        <label>Nombre</label>
        <input
          type="text"
          value={nombre}
          onChange={e => setNombre(e.target.value)}
        />

        <label>Teléfono</label>
        <input
          type="text"
          maxLength="9"
          value={telefono}
          onChange={e => {

            const valor = e.target.value;

            // solo números
            if (/^\d*$/.test(valor)) {
              setTelefono(valor);
            }
          }}
        />

        <label>Nueva contraseña</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button onClick={guardarCambios}>
          Guardar cambios
        </button>

      </div>

    </div>
  );
}

export default Perfil;