import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "../Register.css";

function Register() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const registrar = () => {
    // validar teléfono Perú
    if (!/^9\d{8}$/.test(telefono)) {
      alert("El número debe iniciar con 9 y tener 9 dígitos");
      return;
    }

    API.post("/auth/register", {
      nombre,
      email,
      password,
      rol: "USER"
    }).then(() => {
      alert("Cuenta creada");
      navigate("/login");

    }).catch(err => {
        console.error(err);
        alert("Error al registrar");
      });
  };

  return (
    <div className="register-page">

      <div className="register-card">
        <h2>Crear Cuenta</h2>
        <p>Únete a KayPacha 🏡</p>

        <input 
          placeholder="Nombre"
          onChange={e => setNombre(e.target.value)}
        />

        <input 
          placeholder="Email"
          onChange={e => setEmail(e.target.value)}
        />
        {/* 🔥 TELÉFONO */}
        <input
          type="text"
          placeholder="Número celular"
          maxLength="9"
          value={telefono}
          onChange={e => {

            // solo números
            const valor = e.target.value;

            if (/^\d*$/.test(valor)) {
              setTelefono(valor);
            }
          }}
        />
        <input 
          type="password"
          placeholder="Contraseña"
          onChange={e => setPassword(e.target.value)}
        />

        <button onClick={registrar}>
          Registrarse
        </button>

        <span className="login-link" onClick={() => navigate("/login")}>
          ¿Ya tienes cuenta? Inicia sesión
        </span>
      </div>

    </div>
  );
}

export default Register;