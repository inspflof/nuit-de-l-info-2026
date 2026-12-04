import { createFileRoute } from '@tanstack/react-router'
import { LibraryScene } from '../features/library/LibraryScene'
import './Editorial.css'

export const Route = createFileRoute('/a-propos')({ component: About })

function About() {
  return (
    <LibraryScene trail="Babel / Notes éditoriales" plate="Planche 06 / Le projet">
      <article className="editorial about">
        <p className="eyebrow">05 / Note éditoriale</p>
        <h1>À propos <em>de la Bibliothèque</em></h1>
        <div className="editorial-columns">
          <div className="about-copy">
            <h2 className="eyebrow">I. / Une nouvelle</h2>
            <p>En 1941, Jorge Luis Borges imagine un univers fait de galeries hexagonales. Les livres y contiennent toutes les combinaisons possibles de leurs signes.</p>
            <h2 className="eyebrow">II. / Le projet</h2>
            <p>Cette bibliothèque invite à arpenter la fiction, du plan d’une galerie à la tranche d’un volume, puis à une page parmi toutes celles qui pourraient exister.</p>
          </div>
          <figure className="quote-card">
            <figcaption className="eyebrow">Extrait / Texte original</figcaption>
            <blockquote lang="es">« La Biblioteca es ilimitada<br /> y periódica. »</blockquote>
            <p>La Bibliothèque est illimitée et périodique.</p>
            <cite className="eyebrow">Jorge Luis Borges / La Biblioteca de Babel</cite>
          </figure>
        </div>
      </article>
    </LibraryScene>
  )
}
