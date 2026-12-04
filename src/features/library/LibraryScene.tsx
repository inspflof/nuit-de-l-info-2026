import type { ReactNode } from 'react'
import { v7 as uuidv7 } from 'uuid'
import './LibraryScene.css'

export function createLibraryIndex() {
  return Array.from({ length: 50 }, () => uuidv7())
}

export function shortId(id: string) {
  return id.slice(-8)
}

export function LibraryScene({ trail, children, className = '' }: {
  trail?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`scene ${className}`}>
      {trail && <div className="scene-trail">{trail}</div>}
      {children}
    </section>
  )
}
