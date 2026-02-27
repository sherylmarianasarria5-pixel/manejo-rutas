import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";

import Dashboard from "./Dashboard";
import Servicios from "./Servicios";
import Portafolio from "./Portafolio";
import Soporte from "./Soporte";
import ProyectoDetalle from "./ProyectoDetalle";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/portafolio" element={<Portafolio />} />
        <Route path="/soporte" element={<Soporte />} />
        <Route path="/proyectos/:codigo" element={<ProyectoDetalle />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// ¿Qué es una SPA?
// Una SPA es una aplicación web que solo carga una vez la página principal.
// Cuando el usuario navega entre las opciones, no se recarga toda la página,
// sino que solo cambia el contenido. Esto hace que la aplicación sea más rápida
// y se sienta como una app normal.

// ¿Para qué sirve BrowserRouter?
// BrowserRouter se usa para manejar la navegación de la aplicación.
// Permite cambiar de una página a otra usando la URL del navegador,
// sin que la página se recargue completa.

// ¿Cuál es la función de Route?
// Route sirve para indicar qué componente se debe mostrar según la ruta.
// Dependiendo de la dirección (por ejemplo /servicios o /portafolio),
// React muestra un componente diferente en pantalla.

// ¿Qué hace useParams?
// useParams permite obtener datos que vienen en la URL.
// Se usa cuando la ruta es dinámica, por ejemplo /proyectos/20,
// donde el número 20 se puede leer dentro del componente.

// ¿Cuándo usaría useNavigate?
// useNavigate se utiliza cuando quiero cambiar de página con un botón
// o después de realizar una acción, como guardar información o regresar
// al inicio sin tener que usar un enlace.