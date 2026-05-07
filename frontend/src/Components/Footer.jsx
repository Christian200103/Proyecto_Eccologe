import "./Footer.css";
import { FaFacebook, FaInstagram, FaYoutube, FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* CONTACTO */}
        <div className="footer-section">
          <h3>Contacto</h3>
          <p><FaMapMarkerAlt />Vía Evitamiento, Ayacucho, Perú</p>
          <p><FaPhone />+51 905-433-962</p>
          <p><FaEnvelope /> kaypacha@gmail.com</p>

          <div className="socials">
            <FaFacebook />
            <FaInstagram />
            <FaYoutube />
          </div>
        </div>

        {/* COMPAÑÍA */}
        <div className="footer-section">
          <h3>Compañía</h3>
          <p>Nosotros</p>
          <p>Contacto</p>
          <p>Privacidad</p>
          <p>Términos</p>
        </div>

        {/* SERVICIOS */}
        <div className="footer-section">
          <h3>Servicios</h3>
          <p>Cabañas</p>
          <p>Restaurante</p>
          <p>Piscina</p>
          <p>Eventos</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 KayPacha - Todos los derechos reservados</p>
      </div>

    </footer>
  );
}

export default Footer;