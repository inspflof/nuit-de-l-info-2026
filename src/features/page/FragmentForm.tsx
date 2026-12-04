import { useId } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { FRAGMENT_LIMIT } from './fragment'
import './FragmentForm.css'

export function FragmentForm({ query = '', label = 'Chercher un fragment' }: { query?: string; label?: string }) {
  const id = useId()
  const navigate = useNavigate()
  return (
    <form className="fragment-form" action="/recherche" method="get" role="search" onSubmit={event => {
      const fragment = new FormData(event.currentTarget).get('q')
      if (typeof fragment !== 'string') return

      event.preventDefault()
      void navigate({ to: '/recherche', search: { q: fragment } })
    }}>
      <label htmlFor={id} className="visually-hidden">{label}</label>
      <input id={id} enterKeyHint="search" autoComplete="off" name="q" maxLength={FRAGMENT_LIMIT} defaultValue={query} placeholder="Chercher un fragment…" required />
      <button type="submit" aria-label="Lancer la recherche"><span aria-hidden="true">→</span></button>
    </form>
  )
}
