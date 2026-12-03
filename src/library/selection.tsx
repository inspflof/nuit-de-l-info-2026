import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { catalogNumbers } from './catalog'

export function Selection({
  title,
  trail,
  children,
}: {
  title: string
  trail?: ReactNode
  children: ReactNode
}) {
  return (
    <main className="selection">
      {trail && (
        <nav className="trail" aria-label="Fil d’Ariane">
          <Link to="/">Salles</Link>
          {trail}
        </nav>
      )}
      <h1>{title}</h1>
      {children}
    </main>
  )
}

export function CatalogGrid({
  count,
  className,
  children,
}: {
  count: number
  className?: string
  children: (value: string) => ReactNode
}) {
  return (
    <ul className={`catalog-grid ${className ?? ''}`}>
      {catalogNumbers(count).map((value) => <li key={value}>{children(value)}</li>)}
    </ul>
  )
}
