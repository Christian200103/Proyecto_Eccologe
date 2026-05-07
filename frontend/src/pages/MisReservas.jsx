import { useEffect, useState } from "react";
import API from "../services/api";
import "../MisReservas.css";
function MisReservas() {
  const [reservas, setReservas] = useState([]);
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  useEffect(() => {
    if (usuario) {
      API.get(`/reservas/usuario/${usuario.id}`)
        .then(res => setReservas(res.data))
        .catch(err => console.error("Error al traer reservas:", err));
    }
  }, [usuario]);

  const eliminarReserva = (id) => {
     if (!confirm("¿Seguro que quieres eliminar esta reserva?")) return;
    API.delete(`/reservas/${id}`)
      .then(() => {
        setReservas(reservas.filter(r => r.id !== id));
        alert("Reserva eliminada");
      })
      .catch(err => console.error(err));
  };

  return (
  <div className="misreservas-page">

    <div className="misreservas-header">
      <h1>Mis Reservas</h1>
      <p>Administra y revisa tus reservas realizadas</p>
    </div>

    {reservas.length === 0 ? (

      <div className="empty-reservas">
        <h3>No tienes reservas aún</h3>
        <p>Cuando reserves una cabaña aparecerá aquí.</p>
      </div>

    ) : (

      <div className="reservas-grid">

        {reservas.map(r => (

          <div className="misreserva-card" key={r.id}>

            <div className="card-top">

              <div>
                <h3>{r.cabana?.nombre}</h3>
                <span className="estado-activa">
                  Reserva Activa
                </span>
              </div>

            </div>

            <div className="card-body">

              <div className="info-item">
                <span>Fecha entrada</span>
                <strong>{r.fechaInicio}</strong>
              </div>

              <div className="info-item">
                <span>Fecha salida</span>
                <strong>{r.fechaFin}</strong>
              </div>

              <div className="info-item">
                <span>Total pagado</span>
                <strong>S/. {r.total}</strong>
              </div>

            </div>

            <button
              className="btn-cancelar"
              onClick={() => eliminarReserva(r.id)}
            >
              Cancelar Reserva
            </button>

          </div>

        ))}

      </div>

    )}

  </div>
);
}

export default MisReservas;