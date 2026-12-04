import { createMemoryHistory, RouterProvider } from '@tanstack/react-router'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { getRouter } from './router'

// Vite normally compiles this boundary into a server call in the browser.
// Execute the validator and handler locally for the server-rendered route tests.
vi.mock('@tanstack/react-start', () => ({
  createServerFn: () => ({
    validator: (validate: (input: unknown) => string) => ({
      handler: (handle: (input: { data: string }) => string) =>
        ({ data }: { data: unknown }) => handle({ data: validate(data) }),
    }),
  }),
}))

async function renderRoute(path: string) {
  const router = getRouter()
  router.update({ history: createMemoryHistory({ initialEntries: [path] }) })
  await router.load()
  return renderToStaticMarkup(<RouterProvider router={router} />)
}

describe('navigation dans la bibliothèque', () => {
  it.each([
    ['/', 'Galerie', '/room/'],
    ['/room/r', 'Mur', '/room/r/shelf/'],
    ['/room/r/shelf/s', 'Volume', '/room/r/shelf/s/book/'],
    ['/room/r/shelf/s/book/b', 'Page', '/room/r/shelf/s/book/b/page/'],
  ])('affiche les dix liens de %s', async (path, label, prefix) => {
    const html = await renderRoute(path)
    const links = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)]

    expect(links).toHaveLength(10)
    expect(new Set(links.map(([, href]) => href)).size).toBe(10)

    for (const [index, [, href, text]] of links.entries()) {
      expect(href.startsWith(prefix)).toBe(true)
      const id = href.slice(prefix.length)
      expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      expect(text).toBe(label === 'Galerie'
        ? `${label} : ${id.slice(-8)}`
        : `${label} ${String(index + 1).padStart(2, '0')}`)
    }
  })

  it('affiche la page 404 et permet de revenir à l’accueil', async () => {
    const html = await renderRoute('/cote-introuvable')

    expect(html).toContain('Cote introuvable / 404')
    expect(html).toMatch(/href="\/"[^>]*><span>Revenir à l’accueil<\/span>/)
  })

  it('refuse une adresse de lecture trop longue', async () => {
    const pageId = 'a'.repeat(1025)
    const html = await renderRoute(`/room/r/shelf/s/book/b/page/${pageId}`)

    expect(html).toContain('Cote introuvable / 404')
    expect(html).not.toContain('class="page-text"')
  })

  it('génère un texte de 40 lignes stable pour une adresse donnée', async () => {
    const bookPath = '/room/r/shelf/s/book/b/page/'
    const readPage = async (id: string) => {
      const html = await renderRoute(bookPath + id)
      return html.match(/<pre\b[^>]*>([\s\S]*?)<\/pre>/)?.[1]
    }

    const page = await readPage('first')
    expect(page).toBeDefined()
    const lines = page?.split('\n') ?? []
    expect(lines).toHaveLength(40)
    for (const line of lines) {
      expect(line).toMatch(/^[a-z ,.]{80}$/)
    }
    expect(await readPage('first')).toBe(page)
    expect(await readPage('second')).not.toBe(page)
  })
})
