import { Link } from "react-router-dom";
import { jugadores } from "../Data/Imagenes";
import "../App.css";

function Home() {
  return (
    <div>
      <h1 className="titulo">Álbum</h1>

      <div className="grid">
        {jugadores.map((jugador) => (
          <Link 
            key={jugador.id} 
            to={`/jugador/${jugador.id}`} 
            style={{ textDecoration: "none" }}
          >
            <div className="card">
              <img src={jugador.imagen} alt={jugador.nombre} />
              <div className="nombre">{jugador.nombre}</div>
              <div className="dorsal">#{jugador.dorsal}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;


