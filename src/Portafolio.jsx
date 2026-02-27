import { Link } from "react-router-dom";

function Portafolio() {
  return (
    <div>
      <h1>Portafolio</h1>

      <Link to="/proyectos/20">Proyecto 20</Link>
      <br />
      <Link to="/proyectos/19">Proyecto 19</Link>
    </div>
  );
}

export default Portafolio;