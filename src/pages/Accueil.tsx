
import { Link } from 'react-router-dom';
import bmxPhoto from '../assets/bmx photo.jpg';

export default function Accueil() {
  return (
    <main className="home">
      <nav className="navbar">
        <h2>JULES<span>.</span></h2>
        <div>
          <Link to="/">Accueil</Link>
          <Link to="/passions">Mes passions</Link>
          <Link to="/apropos">À propos</Link>
        </div>
      </nav>

      <section
        className="hero"
        style={{
  backgroundImage: `linear-gradient(rgba(10,18,29,0.45), rgba(10,18,29,0.85)), url(${bmxPhoto})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center 70%',
  backgroundRepeat: 'no-repeat'
}}
      >
        <p className="eyebrow">BIENVENUE DANS MON UNIVERS</p>

        <h1>
          SALUT, MOI C'EST <span>JULES.</span>
        </h1>

        <h2>14 ANS · DYNAMIQUE · SPORTIF</h2>

        <p>
          Passionné de sport, de vitesse et de découvertes,
          bienvenue sur mon site personnel !
        </p>

        <Link className="main-button" to="/passions">
          DÉCOUVRIR MES PASSIONS →
        </Link>
      </section>

      <footer>© 2026 JULES — MON UNIVERS</footer>
    </main>
  );
}

