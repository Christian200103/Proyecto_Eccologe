import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Cabins from "./pages/Cabins";
import Reserva from "./pages/Reserva";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./pages/ProtectedRoute";
import MisReservas from "./pages/MisReservas";
import AdminPanel from "./pages/AdminPanel";
import AdminCabanas from "./pages/AdminCabanas";
import Nosotros from "./pages/Nosotros";
import Perfil from "./pages/Perfil";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

function AppContent() {

  const location = useLocation();

  // 🔥 páginas donde NO aparece navbar
  const ocultarNavbar = [
    "/login",
    "/register"
  ];

  // 🔥 páginas donde NO aparece footer
  const ocultarFooter = [
    "/login",
    "/register",
    "/perfil"
  ];

  return (
    <>
      {/* NAVBAR */}
      {!ocultarNavbar.includes(location.pathname) && (
        <Navbar />
      )}

      {/* RUTAS */}
      <Routes>

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Cabins />
            </ProtectedRoute>
          }
        />

        <Route
          path="/reserva/:id"
          element={
            <ProtectedRoute>
              <Reserva />
            </ProtectedRoute>
          }
        />

        <Route path="/mis-reservas" element={<MisReservas />} />

        <Route path="/admin" element={<AdminPanel />} />

        <Route path="/admin/cabanas" element={<AdminCabanas />} />

        <Route path="/nosotros" element={<Nosotros />} />

        <Route path="/perfil" element={<Perfil />} />

      </Routes>

      {/* FOOTER */}
      {!ocultarFooter.includes(location.pathname) && (
        <Footer />
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;