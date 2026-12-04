import { createFileRoute, Link } from '@tanstack/react-router'
import { LibraryScene } from '../features/library/LibraryScene'
import { ENTRY_ROOM, FEATURED_BOOK } from '../features/library/catalogue'
import { FragmentForm } from '../features/page/FragmentForm'
import { fragmentPageId, FRAGMENT_LIMIT, normalizeFragment } from '../features/page/fragment'
import './Editorial.css'

export const Route = createFileRoute('/recherche')({
  validateSearch: (search: Record<string, unknown>) => {
    const { q } = search
    const text = typeof q === 'string' || typeof q === 'boolean' || typeof q === 'number' || q === null
      ? String(q)
      : ''
    return { q: text.slice(0, FRAGMENT_LIMIT) }
  },
  component: SearchPage,
})

function SearchPage() {
  const { q } = Route.useSearch()
  const fragment = normalizeFragment(q)
  const isMatch = /^[a-z ,.]+$/.test(fragment) && fragment.length <= FRAGMENT_LIMIT
  const pageId = isMatch ? fragmentPageId(fragment) : '128'

  return (
    <LibraryScene trail="Babel / Index des fragments" plate="Planche 05 / La recherche">
      <div className="editorial">
        <p className="eyebrow">04 / Index des fragments</p>
        <h1>Chercher dans l’infini</h1>
        <p className="editorial-intro">Dans une bibliothèque qui contient tous les livres possibles,<br className="desktop-break" /> un fragment suffit pour trouver une adresse.</p>
        <div className="editorial-columns">
          <section>
            <h2 className="eyebrow">Fragment à rechercher</h2>
            <FragmentForm key={q} query={q} />
            <p className="editorial-note">Lettres, espaces, virgules et points. Les accents sont ignorés.</p>
          </section>
          <section>
            <h2 className="eyebrow">{q ? 'Résultat de recherche' : 'Exemple de résultat'}</h2>
            {q && !isMatch ? (
              <p className="editorial-note">Ce fragment est introuvable avec l’alphabet de la bibliothèque.</p>
            ) : (
              <>
                <div className="volume-notice">
                  <p className="eyebrow">Notice / Volume 17</p>
                  <h3>Les chambres du silence</h3>
                  <p className="eyebrow">Hex 7C42 / Mur 02 / Ét. 03 / Vol. 17</p>
                  {isMatch && <p className="editorial-note">« {fragment} »</p>}
                </div>
                <Link to="/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId" params={{ roomId: ENTRY_ROOM, shelfId: '2', bookId: FEATURED_BOOK, pageId }} className="hex-button primary">
                  <span>{q ? 'Lire le fragment' : 'Ouvrir la page 128'} →</span>
                </Link>
              </>
            )}
          </section>
        </div>
      </div>
    </LibraryScene>
  )
}
