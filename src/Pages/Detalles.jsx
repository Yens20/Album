import { useParams, Link } from "react-router-dom";
import { jugadores } from "../Data/Imagenes";

function Detalle() {
  const { id } = useParams();

  const jugador = jugadores.find(
    (j) => j.id === parseInt(id)
  );

  if (!jugador) {
    return <h2>Jugador no encontrado</h2>;
  }

 return (
  <div className="detalle-container">
    <div className="detalle-card">
      <h1>{jugador.nombre}</h1>

      <img
        src={jugador.imagen}
        alt={jugador.nombre}
        className="detalle-img"
      />

      <p><strong>Dorsal:</strong> {jugador.dorsal}</p>
      <p><strong>Posición:</strong> {jugador.posicion}</p>
      <p><strong>Nacionalidad:</strong> {jugador.nacionalidad}</p>

      <Link to="/" className="volver-btn">
        Volver al álbum
      </Link>
    </div>
  </div>
);


}

export default Detalle;
