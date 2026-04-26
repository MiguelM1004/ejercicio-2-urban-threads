import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <main className="home">

      {/* Hero - fondo oscuro */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            ESTILO URBANO <span className="hero-highlight">REDEFINIDO</span>
          </h1>
          <p className="hero-subtitle">
            Descubre nuestra colección exclusiva de ropa urbana minimalista
          </p>
          <Link to="/productos" className="hero-btn">EXPLORAR COLECCIÓN</Link>
        </div>
      </section>

      {/* Features - fondo claro */}
      <section className="features">
        <div className="features-grid">

          <div className="feature-card">
            <div className="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <h3>DISEÑO ÚNICO</h3>
            <p>Piezas exclusivas con estética urbana y minimalista</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <h3>CALIDAD PREMIUM</h3>
            <p>Materiales de alta calidad para máxima durabilidad</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
              </svg>
            </div>
            <h3>ENVÍO RÁPIDO</h3>
            <p>Entrega express en 24-48 horas</p>
          </div>

        </div>
      </section>

    </main>
  );
}

export default Home;
