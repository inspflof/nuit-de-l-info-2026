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
    'referrer-policy': 'strict-origin-when-cross-origin',
  }))
})
