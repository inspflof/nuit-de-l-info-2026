import { useLayoutEffect, useRef, useState } from 'react'
import './TurningPage.css'

type Page = {
  id: string
  label: string
  number: number
  text: string
}

function LeafText({ label, text }: Pick<Page, 'label' | 'text'>) {
  return (
    <>
      <p className="leaf-label eyebrow">Page / {label}</p>
      <pre className="page-text">{text}</pre>
    </>
  )
}

export function TurningPage({ id, label, number, text }: Page) {
  const page = { id, label, number, text }
  const [spread, setSpread] = useState<{ current: Page; previous?: Page }>({ current: page })

  if (spread.current.id !== id) {
    setSpread({ current: page, previous: spread.current })
  }

  const previous = spread.previous
  const backward = previous && number < previous.number
  const heading = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    if (previous && window.matchMedia('(max-width: 480px)').matches) {
      heading.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
  }, [previous])

  return (
    <div className="turning-page" data-turn={previous ? (backward ? 'backward' : 'forward') : undefined}>
      <div className="leaf-content">
        <h2 ref={heading} className="eyebrow" aria-live="polite">Page / {label}</h2>
        <pre className="page-text">{text}</pre>
      </div>
      {previous && (
        <div className="leaf-animation" key={id} aria-hidden="true">
          {backward && <div className="leaf-underlay"><LeafText {...previous} /></div>}
          <div className="leaf-shadow" />
          <div
            className="turning-sheet"
            onAnimationEnd={event => {
              if (event.target === event.currentTarget) {
                setSpread(current => current.current.id === id ? { current: current.current } : current)
              }
            }}
          >
            <div className="leaf-front"><LeafText {...(backward ? page : previous)} /></div>
            <div className="leaf-back" />
          </div>
        </div>
      )}
    </div>
  )
}
