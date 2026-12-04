import { createMiddleware, createStart } from '@tanstack/react-start'
import { setResponseHeaders } from '@tanstack/react-start/server'

const browserSecurity = createMiddleware().server(({ next }) => {
  setResponseHeaders(new Headers({
    'content-security-policy': "frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
    'x-content-type-options': 'nosniff',
    'x-frame-options': 'SAMEORIGIN',
    'referrer-policy': 'strict-origin-when-cross-origin',
  }))
  return next()
})

export const startInstance = createStart(() => ({
  requestMiddleware: [browserSecurity],
}))
