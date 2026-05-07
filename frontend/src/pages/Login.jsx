import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import "../Login.css";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = () => {
    API.post("/auth/login", { email, password })
        .then(res => {
            console.log(res.data); // 👈 para verificar

            localStorage.setItem("usuario", JSON.stringify(res.data)); // 🔥 IMPORTANTE

            alert("Bienvenido " + res.data.nombre);
            navigate("/");
        })
        .catch(() => alert("Error en login"));
};

  return (
  <div className="login-container">

    <div className="login-card">
      <h2>Bienvenido 👋</h2>

      <input 
        placeholder="Email" 
        onChange={e => setEmail(e.target.value)} 
      />

      <input 
        type="password" 
        placeholder="Password" 
        onChange={e => setPassword(e.target.value)} 
      />

      <button onClick={login}>
        Ingresar
      </button>

      <button 
        className="secondary-btn"
        onClick={() => navigate("/register")}
      >
        Crear cuenta
      </button>

      <hr />

      <h4>Síguenos</h4>

      <div className="socials">

  <a
    href="https://www.facebook.com/KaypachaWellnessPlace?locale=es_LA"
    target="_blank"
  >
    <FaFacebook />
  </a>

  <a
    href="https://www.instagram.com/kaypacha_wellness_place/"
    target="_blank"
  >
    <FaInstagram />
  </a>

  <a
    href="https://www.youtube.com/@tucanal"
    target="_blank"
  >
    <FaYoutube />
  </a>

</div>
    </div>

  </div>
);
}

export default Login;