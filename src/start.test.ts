import { setResponseHeaders } from '@tanstack/react-start/server'
import { expect, it, vi } from 'vitest'
import { startInstance } from './start'

vi.mock('@tanstack/react-start/server', () => ({
  setResponseHeaders: vi.fn(),
}))

it('protège les réponses de l’application sans interrompre le traitement de la requête', async () => {
  const { requestMiddleware: [security] = [] } = await startInstance.getOptions()
  const request = new Request('http://localhost/')
  const result = { request, pathname: '/', context: undefined, response: new Response('OK') }
  const next = vi.fn().mockReturnValue(result)

  const response = await security?.options.server?.({ ...result, handlerType: 'router', next })

  expect(response).toBe(result)
  expect(next).toHaveBeenCalledOnce()
  const headers = vi.mocked(setResponseHeaders).mock.calls[0]?.[0]
  expect(headers).toEqual(new Headers({
    'content-security-policy': "frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
    'x-content-type-options': 'nosniff',
    'x-frame-options': 'SAMEORIGIN',
    vary: 'Accept, User-Agent',
    'referrer-policy': 'strict-origin-when-cross-origin',
  }))
})

async function runTerminal(path: string, init?: RequestInit, handlerType: 'router' | 'serverFn' = 'router') {
  const { requestMiddleware: [, terminal] = [] } = await startInstance.getOptions()
  const request = new Request(new URL(path, 'http://localhost'), init)
  const html = new Response('<html></html>', { headers: { 'content-type': 'text/html' } })
  const next = vi.fn().mockResolvedValue({ response: html })
  if (!terminal?.options.server) throw new Error('Middleware terminal manquant')
  const result = await terminal.options.server({
    request, pathname: new URL(request.url).pathname, context: undefined, handlerType, next,
  })
  return { response: result instanceof Response ? result : result.response, next }
}

it.each([
  ['/', { 'user-agent': 'curl/8.0.0', accept: '*/*' }],
  ['/', { accept: 'text/plain' }],
  ['/?format=text', { accept: 'text/html' }],
])('sélectionne le format texte pour %s avec %j', async (path, headers) => {
  const { response, next } = await runTerminal(path, { headers: new Headers(headers as Record<string, string>) })
  expect(next).not.toHaveBeenCalled()
  expect(response.headers.get('content-type')).toContain('text/plain')
})

it('laisse passer les requêtes HTML, les POST et les appels de fonctions serveur', async () => {
  const browser = await runTerminal('/', { headers: { accept: 'text/html', 'user-agent': 'curl/8.0.0' } })
  const post = await runTerminal('/?format=text', { method: 'POST' })
  const serverFn = await runTerminal('/?format=text', undefined, 'serverFn')
  for (const { response, next } of [browser, post, serverFn]) {
    expect(next).toHaveBeenCalledOnce()
    expect(response.headers.get('content-type')).toBe('text/html')
  }
})

it('sert le script de lancement et gère HEAD sur son adresse', async () => {
  const download = await runTerminal('/terminal')
  expect(download.next).not.toHaveBeenCalled()
  expect(download.response.headers.get('content-type')).toContain('text/plain')
  expect(await download.response.text()).toMatch(/^#!.*bash/)
  const head = await runTerminal('/terminal', { method: 'HEAD' })
  expect(await head.response.text()).toBe('')
})
