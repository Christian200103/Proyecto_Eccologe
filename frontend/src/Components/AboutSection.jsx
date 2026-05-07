import "./AboutSection.css";
import Stats from "../Components/Stats";
function AboutSection() {
    const images = [
    "/img/about-1.jpg",
    "/img/about-2.jpg",
    "/img/about-3.jpg",
    "/img/about-4.jpg"
  ];
  return (
    <div className="about">
      <div className="about-container">

        {/* TEXTO */}
        <div className="about-text">
          <h2>Bienvenidos a KayPacha</h2>
          <p>
            Somos una empresa dedicada al alquiler de cabañas en Ayacucho.
            Vive la naturaleza, tranquilidad y comodidad en un solo lugar.
          </p>
          {/* 🔥 CONTADORES */}
          <Stats />
        </div>

        {/* IMÁGENES */}
        <div className="about-images">
          {images.map((img, i) => (
            <img key={i} src={img} alt={`about-${i}`} />
          ))}
        </div>

      </div>
    </div>
  );
}

export default AboutSection;