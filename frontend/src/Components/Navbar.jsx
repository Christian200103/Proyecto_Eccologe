import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  // 🔥 estados para ocultar navbar
  const [show, setShow] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);

  // 🔥 detectar scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll > lastScroll && currentScroll > 80) {
        setShow(false); // bajando
      } else {
        setShow(true); // subiendo
      }

      setLastScroll(currentScroll);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  // logout limpio
 const logout = () => {

  const confirmar = window.confirm(
    "¿Seguro que deseas cerrar sesión?"
  );

  if (!confirmar) return;

  localStorage.removeItem("usuario");
  navigate("/login");
};

  return (
  <nav className={`navbar ${show ? "visible" : "hidden"}`}>

    <h2 className="logo" onClick={() => navigate("/")}>
      KayPacha 🏡
    </h2>

    <div className="links">

      <Link to="/">Inicio</Link>

      <Link to="/nosotros">Nosotros</Link>

      {usuario && (
        <Link to="/mis-reservas">
          Mis Reservas
        </Link>
      )}

      {usuario?.rol === "ADMIN" && (
        <>
          <Link to="/admin">
            Admin
          </Link>

          <Link to="/admin/cabanas">
            Cabañas
          </Link>
        </>
      )}

    </div>

    <div className="usuario">

      {usuario ? (
        <>

          {/* 🔥 USUARIO CLICKABLE */}
          <div
            className="usuario-info"
            onClick={() => navigate("/perfil")}
          >

            <div className="avatar">
              {usuario.nombre.charAt(0)}
            </div>

            <span className="nombre-usuario">
              {usuario.nombre}
            </span>

          </div>

          <button onClick={logout}>
            Salir
          </button>

        </>
      ) : (

        <button onClick={() => navigate("/login")}>
          Ingresar
        </button>

      )}

    </div>

  </nav>
);
}

export default Navbar;