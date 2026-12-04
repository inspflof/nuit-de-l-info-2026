import { useId } from 'react'
import { FRAGMENT_LIMIT } from './fragment'
import './FragmentForm.css'

export function FragmentForm({ query = '', label = 'Chercher un fragment' }: { query?: string; label?: string }) {
  const id = useId()
  return (
    <form className="fragment-form" action="/recherche" method="get" role="search">
      <label htmlFor={id} className="visually-hidden">{label}</label>
      <input id={id} name="q" maxLength={FRAGMENT_LIMIT} defaultValue={query} placeholder="Chercher un fragment…" required />
      <button type="submit" aria-label="Lancer la recherche">→</button>
    </form>
  )
}
