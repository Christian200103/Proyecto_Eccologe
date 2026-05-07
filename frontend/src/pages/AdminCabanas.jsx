import { useEffect, useState } from "react";
import API from "../services/api";
import "../Admin.css";

function AdminCabanas() {

  const [cabanas, setCabanas] = useState([]);
  const [editando, setEditando] = useState(null);

  const [nueva, setNueva] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    capacidad: "",
    imagen:""
  });

  useEffect(() => {
    cargarCabanas();
  }, []);

  const cargarCabanas = () => {
    API.get("/cabanas")
      .then(res => setCabanas(res.data))
      .catch(err => console.error(err));
  };

  const guardarCabana = () => {

    if (editando) {

      API.put(`/cabanas/${editando.id}`, nueva)
        .then(() => {
          cargarCabanas();
          limpiarFormulario();
        });

    } else {

      API.post("/cabanas", nueva)
        .then(() => {
          cargarCabanas();
          limpiarFormulario();
        });

    }
  };

  const eliminarCabana = (id) => {

  const confirmar = window.confirm(
    "¿Seguro que deseas eliminar esta cabaña?"
  );

  if (!confirmar) return;

  API.delete(`/cabanas/${id}`)
    .then(() => cargarCabanas())
    .catch(err => console.error(err));
};

  const limpiarFormulario = () => {

    setEditando(null);

    setNueva({
      nombre: "",
      descripcion: "",
      precio: "",
      capacidad: "",
      imagen:""
    });
  };

  return (

    <div className="admin-page">

      {/* HEADER */}

      <div className="admin-header">
        <h1 className="admin-title">
          Gestión de Cabañas
        </h1>

        <p>
          Administra las cabañas disponibles del sistema KayPacha
        </p>
      </div>

      {/* FORM */}

      <div className="cabana-form-card">

        <h2>
          {editando ? "Editar Cabaña" : "Nueva Cabaña"}
        </h2>

        <div className="cabana-form">

          <input
            type="text"
            placeholder="Nombre de la cabaña"
            value={nueva.nombre}
            onChange={e => setNueva({
              ...nueva,
              nombre: e.target.value
            })}
          />

          <textarea
            placeholder="Descripción"
            value={nueva.descripcion}
            onChange={e => setNueva({
              ...nueva,
              descripcion: e.target.value
            })}
          />

          <div className="form-row">

            <input
              type="number"
              placeholder="Precio"
              value={nueva.precio}
              onChange={e => setNueva({
                ...nueva,
                precio: e.target.value
              })}
            />

            <input
              type="number"
              placeholder="Capacidad"
              value={nueva.capacidad}
              onChange={e => setNueva({
                ...nueva,
                capacidad: e.target.value
              })}
            />
            <input
              placeholder="Nombre imagen"
              value={nueva.imagen}
              onChange={e => setNueva({...nueva, imagen:e.target.value})}
            />
          </div>

          <div className="form-actions">

            <button
              className="btn-save"
              onClick={guardarCabana}
            >
              {editando ? "Actualizar" : "Crear Cabaña"}
            </button>

            {editando && (
              <button
                className="btn-cancel"
                onClick={limpiarFormulario}
              >
                Cancelar
              </button>
            )}

          </div>

        </div>

      </div>

      {/* GRID */}

      <div className="cabanas-grid">

        {cabanas.map(c => (

          <div key={c.id} className="cabana-card">

            <div className="cabana-top">

              <div>
                <h3>{c.nombre}</h3>
                <span className="precio">
                  S/. {c.precio}
                </span>
              </div>

              <div className="capacidad-badge">
                {c.capacidad} personas
              </div>

            </div>

            <p className="cabana-desc">
              {c.descripcion}
            </p>

            <div className="cabana-actions">

              <button
                className="btn-edit"
                onClick={() => {

                  setEditando(c);

                  setNueva({
                    nombre: c.nombre,
                    descripcion: c.descripcion,
                    precio: c.precio,
                    capacidad: c.capacidad,
                    imagen:c.imagen
                  });

                  window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                  });

                }}
              >
                Editar
              </button>

              <button
                className="btn-delete"
                onClick={() => eliminarCabana(c.id)}
              >
                Eliminar
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AdminCabanas;