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
        <p>Créé pour la Nuit de l’Info 2026, ce projet s’inspire de <cite>La Bibliothèque de Babel</cite>, une nouvelle de Jorge Luis Borges publiée en 1941. Borges y imagine une bibliothèque qui contient toutes les combinaisons possibles d’un même alphabet.</p>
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
