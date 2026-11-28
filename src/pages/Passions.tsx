
import { Link } from 'react-router-dom';

import veloPhoto from '../assets/tadej.jpeg';
import bmxPhoto from '../assets/bmx race.jpeg';
import f1Photo from '../assets/Lewis-Hamilton-le-11-octobre-2026-2363679.webp';
import motoPhoto from '../assets/marc marquez.jpeg';
import lecturePhoto from '../assets/livre.jpeg';

const passions = [
  {
    nom: 'Vélo de route',
    description: 'Le plaisir de rouler, de progresser et de découvrir de nouvelles routes.',
    photo: veloPhoto,
  },
  {
    nom: 'BMX Race',
    description: 'De la vitesse, des sauts et de l’adrénaline sur la piste.',
    photo: bmxPhoto,
  },
  {
    nom: 'Formule 1',
    description: 'Les courses, les pilotes, les dépassements et la compétition.',
    photo: f1Photo,
  },
  {
    nom: 'MotoGP',
    description: 'La vitesse et le spectacle des courses de motos.',
    photo: motoPhoto,
  },
  {
    nom: 'Lecture',
    description: 'Découvrir des histoires et explorer de nouveaux univers.',
    photo: lecturePhoto,
  },
];

export default function Passions() {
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

      <header className="passions-header">
        <p className="eyebrow">MON UNIVERS</p>
        <h1>MES <span>PASSIONS</span></h1>
        <p>Voici les activités et les univers que j'aime !</p>
      </header>

      <section className="passions-grid">
        {passions.map((passion) => (
          <article
            className="passion-card photo-card"
            key={passion.nom}
            style={{
              backgroundImage: `linear-gradient(to top, rgba(10,18,29,0.95), rgba(10,18,29,0.15)), url("${passion.photo}")`,
            }}
          >
            <div className="photo-card-content">
              <h2>{passion.nom}</h2>
              <p>{passion.description}</p>
            </div>
          </article>
        ))}
      </section>

      <div className="back-home">
        <Link className="main-button" to="/">
          ← RETOUR À L'ACCUEIL
        </Link>
      </div>

      <footer>© 2026 JULES — MON UNIVERS</footer>
    </main>
  );
}
