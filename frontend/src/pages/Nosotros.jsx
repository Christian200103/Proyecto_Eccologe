import "../Nosotros.css";

function Nosotros() {
  return (
    <div className="nosotros-page">

      {/* HERO */}
      <section className="nosotros-hero">
  <img src="/img/carousel-1.jpg" className="hero-img" />

  <div className="overlay">
    <h1>Sobre KayPacha</h1>
    <p>Descanso, naturaleza y experiencias inolvidables</p>
  </div>
</section>

      {/* QUIÉNES SOMOS */}
      <section className="nosotros-section container">
        <div className="nosotros-grid">
          <div className="nosotros-text">
            <h2>¿Quiénes Somos?</h2>
            <p>
              KayPacha es una empresa dedicada al alquiler de cabañas en la región
              de Ayacucho. Brindamos espacios cómodos, seguros y rodeados de
              naturaleza para familias, parejas y turistas que buscan tranquilidad.
            </p>

            <p>
              Nuestro objetivo es ofrecer una experiencia única, combinando
              comodidad moderna con el encanto natural de los paisajes andinos.
            </p>
          </div>

          <div className="nosotros-img">
            <img src="/img/End.jpg" />
          </div>
        </div>
      </section>

      {/* MISIÓN VISIÓN */}
      <section className="mision-vision">
        <div className="container cards-two">

          <div className="mv-card">
            <h3>Misión</h3>
            <p>
              Brindar un servicio de hospedaje de calidad mediante cabañas cómodas,
              seguras y accesibles, ofreciendo una excelente atención al cliente.
            </p>
          </div>

          <div className="mv-card">
            <h3>Visión</h3>
            <p>
              Ser la empresa líder en reservas de cabañas en Ayacucho,
              reconocida por innovación, confianza y experiencias memorables.
            </p>
          </div>

        </div>
      </section>

      {/* SERVICIOS */}
      <div className="services-container">

  <div className="service-card-horizontal">
    <img src="/img/Nosotro1.jpg" alt="" />
    <div className="service-info">
      <h4>Cabañas Equipadas</h4>
      <p>En Kaypacha no solo descansas: respiras aire puro, escuchas el silencio y te alineas con la energía andina. Nuestro eco lodge está rodeado de montañas, flora nativa y senderos que te invitan a reconectar contigo mismo y con el entorno.</p>
    </div>
  </div>

  <div className="service-card-horizontal reverse">
    <img src="/img/Nosotros2.jpg" alt="" />
    <div className="service-info">
      <h4>Espacios creados para sanar cuerpo y alma</h4>
      <p>Contamos con cabañas ecológicas, una Maloca ceremonial, piscina con hidromasajes, zonas de meditación y un restaurante saludable. Cada rincón está pensado para tu bienestar, ya sea que busques descanso, introspección o transformación personal.
</p>
    </div>
  </div>

  <div className="service-card-horizontal">
    <img src="/img/Nosotro3.jpg" alt="" />
    <div className="service-info">
      <h4>Más de 10 años de experiencia en turismo consciente</h4>
      <p>Somos pioneros en experiencias de retiro espiritual y sanación natural en Ayacucho. Nuestro equipo humano está preparado para acompañarte con calidez, respeto y profesionalismo en cada etapa de tu estadía.</p>
    </div>
  </div>

  <div className="service-card-horizontal reverse">
    <img src="/img/camp.jpg" alt="" />
    <div className="service-info">
      <h4>A minutos del centro, pero a kilómetros del estrés</h4>
      <p>Kaypacha está estratégicamente ubicado: cerca de la ciudad para fácil acceso, pero inmerso en la tranquilidad de los Andes, lejos del ruido, del caos y de las distracciones. Es el lugar ideal para desconectarte.</p>
    </div>
  </div>

</div>
      

    </div>
  );
}

export default Nosotros;