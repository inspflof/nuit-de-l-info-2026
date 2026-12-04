import { Link, useRouter } from '@tanstack/react-router'
import { LibraryScene } from './LibraryScene'
import './LibraryError.css'

export function LibraryError() {
  const router = useRouter()

  return (
    <LibraryScene>
      <section className="library-error">
        <h1>Impossible de charger cette page</h1>
        <p>Vérifie ta connexion, puis réessaie.</p>
        <button type="button" className="hex-button primary" onClick={() => { void router.invalidate() }}>
          Réessayer
        </button>
        <Link to="/" className="hex-button"><span>Revenir à l’accueil</span></Link>
      </section>
    </LibraryScene>
  )
}
