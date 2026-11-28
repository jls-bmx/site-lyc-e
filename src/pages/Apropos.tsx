
import { Link } from 'react-router-dom';

export default function Apropos() {
  return (
    <main className="passions-page">
      <nav className="navbar">
        <h2>JULES<span>.</span></h2>
        <div>
          <Link to="/">Accueil</Link>
          <Link to="/passions">Mes passions</Link>
          <Link to="/apropos">À propos</Link>
        </div>
      </nav>

      <section className="passions-header">
        <p className="eyebrow">QUI SUIS-JE ?</p>
        <h1>À PROPOS DE <span>MOI</span></h1>
        <p>Salut ! Moi, c'est Jules, j'ai 14 ans.</p>
      </section>

      <section className="passions-grid">
        <article className="passion-card">
          <div className="passion-icon">👋</div>
          <h2>Ma personnalité</h2>
          <p>Je suis quelqu'un de dynamique et sportif, toujours prêt à découvrir de nouvelles choses.</p>
        </article>

        <article className="passion-card">
          <div className="passion-icon">🏁</div>
          <h2>Ce que j'aime</h2>
          <p>Le vélo de route, le BMX Race, la Formule 1, le MotoGP et la lecture.</p>
        </article>
      </section>

      <div className="back-home">
        <Link className="main-button" to="/">← RETOUR À L'ACCUEIL</Link>
      </div>

      <footer>© 2026 JULES — MON UNIVERS</footer>
    </main>
  );
}
