import { useEffect, useState } from "react";
import API from "../services/api";
import "../Admin.css";

function AdminPanel() {
  const [reservas, setReservas] = useState([]);

  useEffect(() => {
    API.get("/reservas/admin")
      .then(res => setReservas(res.data))
      .catch(err => console.error(err));
  }, []);

  const eliminarReserva = (id) => {

  const confirmar = window.confirm(
    "¿Seguro que deseas eliminar esta reserva?"
  );

  if (!confirmar) return;

  API.delete(`/reservas/${id}`)
    .then(() => {
      setReservas(reservas.filter(r => r.id !== id));
    })
    .catch(err => console.error(err));
};

  return (
    <div className="admin-page">

      <div className="admin-header">
        <h2 className="admin-title">
          Panel Administrativo
        </h2>

        <p>
          Gestión y control de reservas realizadas
        </p>
      </div>

      {reservas.length === 0 ? (

        <div className="empty-state">
          <h3>No hay reservas registradas</h3>
        </div>

      ) : (

        <div className="reservas-grid">

          {reservas.map(r => (
            <div key={r.id} className="reserva-card">

              <div className="card-top">

                <div>
                  <h3>{r.cabana?.nombre}</h3>

                  <span className="estado">
                    Reserva activa
                  </span>
                </div>

              </div>

              <div className="card-body">

                <div className="info-row">
                  <span>Cliente</span>
                  <strong>{r.usuario?.nombre || "No disponible"}</strong>
                </div>

                <div className="info-row">
                  <span>Teléfono</span>
                  <strong>{r.usuario?.telefono || "Sin número"}</strong>
                </div>

                <div className="info-row">
                  <span>Entrada</span>
                  <strong>{r.fechaInicio}</strong>
                </div>

                <div className="info-row">
                  <span>Salida</span>
                  <strong>{r.fechaFin}</strong>
                </div>

              </div>

              <div className="card-actions">

                <button
                  className="btn-delete"
                  onClick={() => eliminarReserva(r.id)}
                >
                  Eliminar Reserva
                </button>

              </div>

            </div>
          ))}

        </div>

      )}

    </div>
  );
}

export default AdminPanel;