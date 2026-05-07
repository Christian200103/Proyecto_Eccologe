import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "../Cabins.css";

// 👇 Componentes (asegúrate que existan)
import HeroCarousel from "../Components/HeroCarousel";
import AboutSection from "../Components/AboutSection";

function Cabins() {
  const [cabanas, setCabanas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/cabanas")
      .then(res => {
        console.log("Cabañas:", res.data);
        setCabanas(res.data);
      })
      .catch(err => console.error("Error cargando cabañas:", err));
  }, []);

  return (
    <div>

      {/* 🔥 CARRUSEL */}
      <HeroCarousel />

      {/* 🔥 SOBRE NOSOTROS */}
      <AboutSection />

      {/* 🔥 TÍTULO */}
      <h2 className="titulo-cabanas">
        Reserva nuestras cabañas
      </h2>

      {/* 🔥 LISTA DE CABAÑAS */}
      <div className="contenedor">
        {cabanas
          // 🔥 filtra cabañas vacías (como tu id=4)
          .filter(c => c.nombre && c.precio)
          .map(c => (
            <div className="card" key={c.id}>

              {/* Imagen */}
              <img 
                src={`/img/${c.imagen}`} 
                alt={c.nombre} 
                className="imagen"
              />

              {/* Info */}
              <div className="info">
                <h3>{c.nombre}</h3>

                <p className="descripcion">
                  {c.descripcion || "Sin descripción"}
                </p>

                <p className="precio">
                  S/. {c.precio}
                </p>

                <button
                  onClick={() => navigate(`/reserva/${c.id}`)}
                >
                  Reservar
                </button>
              </div>

            </div>
          ))}
      </div>

    </div>
  );
}

export default Cabins;