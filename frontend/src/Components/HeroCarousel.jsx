import { useState, useEffect } from "react";
import "./HeroCarousel.css";

const images = [
  "/img/carousel-3.jpg",
  "/img/carousel-4.jpg",
  "/img/carousel-5.jpg"
];

function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero">
      <img src={images[index]} alt="cabañas" />

      <div className="overlay">
        <h3>Vive el lujo</h3>
        <h1>Encuentra tu cabaña ideal</h1>
      </div>
    </div>
  );
}

export default HeroCarousel;