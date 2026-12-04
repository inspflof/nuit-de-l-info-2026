// @vitest-environment jsdom

import { createMemoryHistory, RouterProvider } from '@tanstack/react-router'
import { createHash, webcrypto } from 'node:crypto'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getRouter } from './router'

const failNextRead = vi.hoisted(() => ({ value: false }))

vi.mock('@tanstack/react-start', () => ({
  createServerFn: () => ({
    validator: (validate: (value: unknown) => string) => ({
      handler: (handle: (input: { data: string }) => string) =>
        ({ data }: { data: unknown }) => {
          if (failNextRead.value) {
            failNextRead.value = false
            throw new Error('Détail interne de test')
          }
          return handle({ data: validate(data) })
        },
    }),
  }),
}))

let root: Root
const book = '/room/7c42/shelf/2/book/81'

function element<T extends HTMLElement = HTMLElement>(selector: string) {
  const match = document.querySelector<T>(selector)
  if (!match) throw new Error(`Élément introuvable ${selector}`)
  return match
}

async function start(path: string) {
  const router = getRouter()
  router.update({ history: createMemoryHistory({ initialEntries: [path] }) })
  await act(async () => {
    await router.load()
    root.render(<RouterProvider router={router} />)
  })
  return router
}

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.stubGlobal('crypto', { getRandomValues: webcrypto.getRandomValues.bind(webcrypto) })
  vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false })))
  vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined)
  root = createRoot(document)
})

afterEach(async () => {
  await act(async () => root.unmount())
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('interactions de navigation', () => {
  it('affiche l’accueil lors du démarrage du routeur côté navigateur', async () => {
    const router = getRouter()
    router.update({ history: createMemoryHistory({ initialEntries: ['/'] }) })

    await act(async () => root.render(<RouterProvider router={router} />))

    expect(element('main h1').textContent).toContain('La Bibliothèque')
  })

  it('soumet un fragment depuis l’accueil et ouvre son résultat', async () => {
    const router = await start('/')
    const input = element<HTMLInputElement>('.fragment-form input')
    input.value = 'Écho des mots'

    await act(async () => {
      element<HTMLFormElement>('.fragment-form').requestSubmit()
    })

    expect(router.state.location.pathname).toBe('/recherche')
    expect(element<HTMLInputElement>('.fragment-form input').value).toBe('Écho des mots')
    const result = Array.from(document.querySelectorAll('a')).find(link => link.textContent?.includes('Lire le fragment'))
    expect(result).toBeDefined()
    await act(async () => result?.click())
    expect(element('.page-text').textContent?.startsWith('echo des mots')).toBe(true)
  })

  it('ignore une soumission dont le champ n’est pas disponible', async () => {
    const router = await start('/')
    const form = element<HTMLFormElement>('.fragment-form')
    element<HTMLInputElement>('.fragment-form input').disabled = true
    const event = new Event('submit', { bubbles: true, cancelable: true })

    await act(async () => { form.dispatchEvent(event) })

    expect(router.state.location.pathname).toBe('/')
    expect(event.defaultPrevented).toBe(false)
  })

  it('explique une erreur de chargement et permet de réessayer', async () => {
    const router = await start(book)
    failNextRead.value = true

    await act(async () => {
      await router.navigate({
        to: '/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId',
        params: { roomId: '7c42', shelfId: '2', bookId: '81', pageId: '128' },
      })
    })

    expect(element('main h1').textContent).toBe('Impossible de charger cette page')
    expect(element('main').textContent).not.toContain('Détail interne de test')
    await act(async () => { element('.library-error button').click() })
    expect(element('.leaf-content h2').textContent).toBe('Page / 128')
  })

  it('saute à une page depuis le sommaire', async () => {
    const router = await start(book)
    const form = element<HTMLFormElement>('.page-picker')
    const input = element<HTMLInputElement>('.page-picker input')
    input.value = '411'
    await act(async () => { form.requestSubmit() })
    expect(router.state.location.pathname).toBe(book)

    input.value = '410'
    await act(async () => { form.requestSubmit() })
    expect(router.state.location.pathname).toBe(book + '/page/410')
  })

  it('génère le texte de la cote dans le navigateur sans appeler le serveur', async () => {
    vi.stubGlobal('crypto', webcrypto)
    failNextRead.value = true
    try {
      await start(book + '/page/1')
      const text = element('.page-text').textContent ?? ''
      const hash = createHash('sha256').update(text).digest('hex')

      expect(hash).toBe('0e9cf1fe0e8925dad5b85ef930393e4ed42b6033366011ea2ef9504eb8483742')
      expect(failNextRead.value).toBe(true)
    } finally {
      failNextRead.value = false
    }
  })

  it('anime les changements d’écran avec l’API native et respecte le réglage de mouvement', async () => {
    const preference = { matches: true }
    vi.stubGlobal('matchMedia', vi.fn(() => preference))
    vi.stubGlobal('CSS', { supports: () => true })
    const startViewTransition = vi.fn(({ update }: { update: () => Promise<void> }) => ({
      updateCallbackDone: update(),
    }))
    Object.defineProperty(document, 'startViewTransition', { configurable: true, value: startViewTransition })
    try {
      const router = await start('/')

      await act(async () => { await router.navigate({ to: '/a-propos' }) })
      expect(startViewTransition).toHaveBeenCalledOnce()
      expect(startViewTransition).toHaveBeenCalledWith(expect.objectContaining({ types: ['library-screen'] }))

      preference.matches = false
      await act(async () => { await router.navigate({ to: '/' }) })
      expect(startViewTransition).toHaveBeenCalledOnce()
      expect(element('main h1').textContent).toContain('La Bibliothèque')
    } finally {
      Reflect.deleteProperty(document, 'startViewTransition')
    }
  })

  it('utilise une apparition de secours et annule l’animation précédente', async () => {
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: true })))
    const router = await start('/')
    const main = element('main')
    const cancel = vi.fn()
    const animate = vi.fn(() => ({ cancel }))
    Object.defineProperty(main, 'animate', { value: animate })

    await act(async () => { await router.navigate({ to: '/a-propos' }) })
    expect(animate).toHaveBeenCalledOnce()
    expect(element('main h1').textContent).toBe('À propos')

    await act(async () => { await router.navigate({ to: '/' }) })
    expect(cancel).toHaveBeenCalledOnce()
    expect(animate).toHaveBeenCalledTimes(2)
  })

  it('tourne la feuille dans les deux sens et retire le décor à la fin', async () => {
    vi.stubGlobal('matchMedia', vi.fn((query: string) => ({ matches: query === '(max-width: 480px)' })))
    const scrollIntoView = vi.fn()
    const router = await start(book + '/page/128')
    Object.defineProperty(element('.leaf-content h2'), 'scrollIntoView', { value: scrollIntoView })
    const initial = element('.leaf-content pre').textContent

    const turnTo = (pageId: string) => act(async () => {
      await router.navigate({
        to: '/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId',
        params: { roomId: '7c42', shelfId: '2', bookId: '81', pageId },
      })
    })

    const endTurn = () => act(async () => {
      element('.turning-sheet').dispatchEvent(new Event('animationend', { bubbles: true }))
    })

    await turnTo('129')
    expect(element('.turning-page').dataset.turn).toBe('forward')
    expect(scrollIntoView).toHaveBeenCalledWith({ block: 'start', behavior: 'instant' })
    await act(async () => {
      element('.leaf-back').dispatchEvent(new Event('animationend', { bubbles: true }))
    })
    expect(document.querySelector('.turning-sheet')).not.toBeNull()
    expect(element('.leaf-front pre').textContent).toBe(initial)
    expect(element('.leaf-content pre').textContent).not.toBe(initial)
    await endTurn()
    expect(document.querySelector('.turning-sheet')).toBeNull()

    await turnTo('128')
    expect(element('.turning-page').dataset.turn).toBe('backward')
    expect(element('.leaf-front pre').textContent).toBe(initial)
    expect(element('.leaf-underlay pre').textContent).not.toBe(initial)
    await endTurn()
    expect(element('.leaf-content pre').textContent).toBe(initial)
  })
})

it('mesure les transferts de la session et affiche le poids du texte lors du feuilletage local', async () => {
  let receive = (_entries: PerformanceEntry[]) => {}
  let pending: PerformanceEntry[] = []
  const disconnect = vi.fn()

  class TimingObserver {
    static supportedEntryTypes = ['resource', 'navigation']
    observe = vi.fn()
    disconnect = disconnect

    constructor(callback: (list: { getEntries: () => PerformanceEntry[] }) => void) {
      receive = entries => callback({ getEntries: () => entries })
    }

    takeRecords() {
      const queued = pending
      pending = []
      return queued
    }
  }

  function timing(transferSize: number, startTime = performance.now()): PerformanceEntry {
    return { transferSize, startTime } as PerformanceResourceTiming
  }

  const totals = () => [...element('.transfer-meter').querySelectorAll('strong')]
    .map(node => node.textContent)
  vi.stubGlobal('PerformanceObserver', TimingObserver)
  try {
    sessionStorage.setItem('babel-transferred-bytes', '2500')
    const router = await start('/')
    await act(async () => receive([timing(4000, 0), timing(1000), timing(0)]))
    expect(totals()).toEqual(['5 ko', '7,5 ko', '600 ko'])

    pending = [timing(500)]
    await act(async () => router.navigate({ to: '/a-propos' }))
    expect(totals()).toEqual(['0 ko', '8 ko', '600 ko'])

    await act(async () => receive([timing(1100), timing(400, 0)]))
    expect(totals()).toEqual(['1,1 ko', '9,5 ko', '600 ko'])

    await act(async () => router.navigate({ to: '/a-propos', hash: 'contenu' }))
    expect(totals()).toEqual(['1,1 ko', '9,5 ko', '600 ko'])

    vi.stubGlobal('crypto', webcrypto)
    const openPage = (pageId: string) => act(async () => {
      await router.navigate({
        to: '/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId',
        params: { roomId: '7c42', shelfId: '2', bookId: '81', pageId },
      })
    })
    await openPage('1')
    expect(totals()).toEqual(['3,24 ko', '0 ko', '9,5 ko', '600 ko'])
    await openPage('2')
    expect(element('.leaf-content h2').textContent).toBe('Page / 02')
    expect(totals()).toEqual(['3,24 ko', '0 ko', '9,5 ko', '600 ko'])

    pending = [timing(100)]
    await act(async () => window.dispatchEvent(new Event('pagehide')))
    expect(sessionStorage.getItem('babel-transferred-bytes')).toBe('9600')
  } finally {
    sessionStorage.removeItem('babel-transferred-bytes')
  }
})
