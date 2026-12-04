import { createFileRoute } from '@tanstack/react-router'
import { LibraryScene } from '../features/library/LibraryScene'
import './Editorial.css'

export const Route = createFileRoute('/a-propos')({ component: About })

function About() {
  return (
    <LibraryScene>
      <article className="editorial about">
        <h1>À propos</h1>
        <p>Cette bibliothèque interactive s’inspire de <cite>La Bibliothèque de Babel</cite>, une nouvelle de Jorge Luis Borges publiée en 1941.</p>
      </article>
    </LibraryScene>
  )
}
