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
    ['/atlas', 'room-link', 50, '/room/'],
    ['/room/r', 'wall-link', 4, '/room/r/shelf/'],
    ['/room/r/shelf/s', 'book-spine', 160, '/room/r/shelf/s/book/'],
    ['/room/r/shelf/s/book/b', 'page-link', 10, '/room/r/shelf/s/book/b/page/'],
  ] as const)('affiche le catalogue de %s', async (path, className, count, prefix) => {
    const html = await renderRoute(path)
    const links = [...html.matchAll(/<a\b([^>]+)>/g)]
      .filter(([, attributes]) => attributes.includes(`class="${className}"`))
      .map(([, attributes]) => /href="([^"]+)"/.exec(attributes)?.[1])

    expect(links).toHaveLength(count)
    expect(new Set(links).size).toBe(count)
    for (const [index, href] of links.entries()) {
      if (className === 'room-link') {
        expect(href).toMatch(/^\/room\/[0-9a-f-]{36}$/)
      } else {
        expect(href).toBe(prefix + (index + 1))
      }
    }
  })

  it('ouvre une page qui contient le fragment recherché', async () => {
    const search = await renderRoute('/recherche?q=%C3%89cho+des+mots')
    const result = /href="([^"]*\/page\/fragment-[a-f0-9]+)"/.exec(search)
    expect(result).not.toBeNull()
    const html = await renderRoute(result![1])
    expect(html).toMatch(/<pre[^>]*>echo des mots/)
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
