import { createFileRoute, Link } from '@tanstack/react-router'
import { ENTRY_ROOM, PAGE_COUNT } from '../features/library/catalogue'
import { LibraryScene } from '../features/library/LibraryScene'
import './Editorial.css'

export const Route = createFileRoute('/a-propos')({ component: About })

function About() {
  return (
    <LibraryScene>
      <article className="editorial about">
        <h1>À propos</h1>
        <p>Créé pour la Nuit de l’Info 2026, ce projet s’inspire de <cite>La Bibliothèque de Babel</cite>, une nouvelle de Jorge Luis Borges publiée en 1941. Cette bibliothèque paraît infinie à l’échelle humaine. Ses livres rassemblent toutes les combinaisons possibles d’un même alphabet. On pourrait donc y lire l’histoire entière de l’humanité, passée, présente et future.</p>
        <p>
          Notre bibliothèque interactive reprend cette idée pour aborder le musée des réussites de l’humanité. Parcourez les galeries ou cherchez un fragment pour imaginer les textes qui raconteraient les découvertes, les inventions et les aventures collectives de 2006 à 2046.{' '}
          <a href="https://www.nuitdelinfo.com/materiel_communication/2026/sujets/LaNuitDeLInfo2026-Sujet-1-Musee-2026.pdf">Lire le sujet national</a>.
        </p>
        <div className="editorial-columns">
          <section className="about-section">
            <h2>Explorer les galeries</h2>
            <p>Chaque galerie hexagonale comporte quatre murs de livres et deux passages. Choisissez un mur, ouvrez un volume et feuilletez ses {PAGE_COUNT} pages. Une même adresse produit toujours le même texte.</p>
            <Link to="/room/$roomId" params={{ roomId: ENTRY_ROOM }} className="hex-button primary">
              <span>Entrer dans une galerie</span>
            </Link>
          </section>
          <section className="about-section">
            <h2>Retrouver un fragment</h2>
            <p>Saisissez un mot ou une courte phrase. La recherche génère une page qui contient votre fragment et vous donne son adresse pour la retrouver.</p>
            <Link to="/recherche" search={{ q: '' }} className="hex-button">
              <span>Chercher un fragment</span>
            </Link>
          </section>
        </div>
      </article>
    </LibraryScene>
  )
}
