import { useEffect, useState } from "react";
import { FaHome, FaUsers, FaUserTie } from "react-icons/fa";
import "./Stats.css";

function Counter({ end, duration = 2000 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count}</span>;
}

function Stats() {
  return (
    <div className="stats-container">

      <div className="stat-card">
        <FaHome className="icon" />
        <h2><Counter end={5} /></h2>
        <p>Cabañas</p>
      </div>

      <div className="stat-card">
        <FaUserTie className="icon" />
        <h2><Counter end={15} /></h2>
        <p>Personal</p>
      </div>

      <div className="stat-card">
        <FaUsers className="icon" />
        <h2><Counter end={50} /></h2>
        <p>Clientes</p>
      </div>

    </div>
  );
}

export default Stats;