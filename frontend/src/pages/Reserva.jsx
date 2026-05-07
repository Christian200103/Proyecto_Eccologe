import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { DateRange } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import "../Reserva.css";

import { 
  FaBed, 
  FaBath, 
  FaUsers, 
  FaCalendarAlt, 
  FaMoneyBillWave 
} from "react-icons/fa";

function Reserva() {
  const { id } = useParams();

  const [cabana, setCabana] = useState(null);
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [total, setTotal] = useState(0);
  const [reservas, setReservas] = useState([]);

  const [rango, setRango] = useState([{
    startDate: new Date(),
    endDate: new Date(),
    key: "selection"
  }]);

  // 🔥 CARGAR DATOS
  useEffect(() => {
    API.get(`/cabanas/${id}`)
      .then(res => setCabana(res.data))
      .catch(err => console.error(err));

    API.get(`/reservas/cabana/${id}`)
      .then(res => setReservas(res.data))
      .catch(err => console.error(err));

  }, [id]);

  // 🔥 BLOQUEAR FECHAS
  const fechasBloqueadas = reservas.flatMap(r => {
    let fechas = [];
    let actual = new Date(r.fechaInicio);
    let fin = new Date(r.fechaFin);

    while (actual <= fin) {
      fechas.push(new Date(actual));
      actual.setDate(actual.getDate() + 1);
    }

    return fechas;
  });

  // 🔥 CALCULAR TOTAL
  useEffect(() => {
    if (fechaInicio && fechaFin && cabana) {
      const inicio = new Date(fechaInicio);
      const fin = new Date(fechaFin);

      const dias = (fin - inicio) / (1000 * 60 * 60 * 24);

      setTotal(dias > 0 ? dias * cabana.precio : 0);
    }
  }, [fechaInicio, fechaFin, cabana]);

  // 🔥 CALCULAR NOCHES
  const calcularNoches = () => {
    if (!fechaInicio || !fechaFin) return 0;

    const inicio = new Date(fechaInicio);
    const fin = new Date(fechaFin);

    return (fin - inicio) / (1000 * 60 * 60 * 24);
  };

  // 🔥 RESERVAR
  const reservar = () => {
    if (!fechaInicio || !fechaFin) {
      alert("Selecciona fechas");
      return;
    }

    const usuario = JSON.parse(localStorage.getItem("usuario"));

    API.post("/reservas", {
      usuarioId: usuario.id,
      cabanaId: cabana.id,
      fechaInicio,
      fechaFin,
      total
    })
    .then(() => alert("Reserva creada con éxito"))
    .catch(() => alert("Error al reservar"));
  };

  if (!cabana) return <div>Cargando...</div>;

  return (
    <div className="reserva-container">

      {/* IZQUIERDA */}
      <div className="cabana-card">

        <img 
          src={`/img/${cabana.imagen}`}
          alt={cabana.nombre}
          className="cabana-img"
        />

        <h2>{cabana.nombre}</h2>
        <p>{cabana.descripcion}</p>

        <div className="info-icons">
          <span><FaBed /> {cabana.camas} camas</span>
          <span><FaBath /> {cabana.banos} baños</span>
          <span><FaUsers /> {cabana.capacidad} personas</span>
        </div>

        <h3>S/. {cabana.precio} / noche</h3>
      </div>

      {/* DERECHA */}
      <div className="reserva-box">

        <h3><FaCalendarAlt /> Selecciona fechas</h3>

        <DateRange
          ranges={rango}
          onChange={item => {
            setRango([item.selection]);

            setFechaInicio(
              item.selection.startDate.toISOString().split("T")[0]
            );
            setFechaFin(
              item.selection.endDate.toISOString().split("T")[0]
            );
          }}
          disabledDates={fechasBloqueadas}
          minDate={new Date()}
          rangeColors={["#ff385c"]}
        />

        {/* RESUMEN */}
        <div className="resumen">

          <p><FaMoneyBillWave /> {calcularNoches()} noches</p>

          <div className="fila-precio">
            <span>S/. {cabana.precio} x {calcularNoches()}</span>
            <span>S/. {total}</span>
          </div>

          <hr />

          <h2>Total: S/. {total}</h2>

          <button onClick={reservar}>
            Reservar
          </button>

        </div>
          <h4 style={{ marginTop: "20px" }}>Fechas no disponibles</h4>

<div className="fechas-ocupadas">
  {reservas.length === 0 ? (
    <p>No hay reservas aún</p>
  ) : (
    reservas.map((r, i) => (
      <div key={i} className="fecha-item">
        {r.fechaInicio} → {r.fechaFin}
      </div>
    ))
  )}
</div>
      </div>

    </div>
  );
}

export default Reserva;