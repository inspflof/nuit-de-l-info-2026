import type { ReactNode } from 'react'
import { v7 as uuidv7 } from 'uuid'
import './LibraryScene.css'

export function createLibraryIndex() {
  return Array.from({ length: 50 }, () => uuidv7())
}

export function shortId(id: string) {
  return id.slice(-8)
}

export function LibraryScene({ trail, plate, children, className = '' }: {
  trail: ReactNode
  plate?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`scene ${className}`}>
      <div className="scene-trail"><span>{trail}</span>{plate && <span className="scene-plate">{plate}</span>}</div>
      {children}
    </section>
  )
}
