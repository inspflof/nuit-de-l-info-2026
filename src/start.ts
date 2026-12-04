import { createMiddleware, createStart } from '@tanstack/react-start'
import { setResponseHeaders } from '@tanstack/react-start/server'

import { terminalResponse } from './features/library/terminal.server'
import terminalScript from './features/library/terminal.sh?raw'

const browserSecurity = createMiddleware().server(({ next }) => {
  setResponseHeaders(new Headers({
    'content-security-policy': "frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
    'x-content-type-options': 'nosniff',
    'x-frame-options': 'SAMEORIGIN',
    vary: 'Accept, User-Agent',
    'referrer-policy': 'strict-origin-when-cross-origin',
  }))
  return next()
})

const terminalMode = createMiddleware().server(({ request, handlerType, next }) => {
  if (handlerType !== 'router' || !['GET', 'HEAD'].includes(request.method)) return next()

  const url = new URL(request.url)
  if (url.pathname === '/terminal' || url.pathname === '/terminal/') {
    return new Response(request.method === 'HEAD' ? null : terminalScript, {
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    })
  }
  const accept = request.headers.get('accept')?.trim()
  const isCurl = /^curl\//i.test(request.headers.get('user-agent') ?? '')
  if (url.searchParams.get('format') === 'text' || accept === 'text/plain' || (isCurl && (!accept || accept === '*/*'))) {
    return terminalResponse(request, url)
  }
  return next()
})

export const startInstance = createStart(() => ({
  requestMiddleware: [browserSecurity, terminalMode],
}))
