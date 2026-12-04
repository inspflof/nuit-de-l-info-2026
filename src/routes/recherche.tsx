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
    <LibraryScene>
      <div className="editorial">
        <h1>Chercher un fragment</h1>
        <div className="editorial-columns">
          <section>
            <FragmentForm key={q} query={q} />
            <p className="editorial-note">Les accents sont ignorés.</p>
          </section>
          <section>
            <h2 className="eyebrow">{q ? 'Résultat' : 'Exemple'}</h2>
            {q && !isMatch ? (
              <p className="editorial-note" role="status">Ce fragment est introuvable avec l’alphabet de la bibliothèque. Utilise des lettres, des espaces, des virgules ou des points.</p>
            ) : (
              <>
                {isMatch && <p className="result-fragment">« {fragment} »</p>}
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
