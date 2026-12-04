import type { ReactNode } from 'react'
import './LibraryScene.css'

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
