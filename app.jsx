// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import './style/styles.css';
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/dashboard.jsx";
import "./app.jsx";    


function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Navbar arriba */}
        <Navbar />

        <div className="layout">
          {/* Sidebar */}
          <aside className="sidebar">
            <ul>
              <li><a href="/">🏠 Dashboard</a></li>
              <li><a href="/reportes">📊 Reportes</a></li>
              <li><a href="/configuracion">⚙️ Configuración</a></li>
            </ul>
          </aside>

          {/* Contenido principal */}
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/login" element={<Login />} />
              <Route path="/reportes" element={<div>Sección Reportes</div>} />
              <Route path="/configuracion" element={<div>Sección Configuración</div>} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
