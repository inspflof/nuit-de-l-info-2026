// Production server entry for Prisma Compute.
// Serves the SSR handler built by `vite build` (dist/server/server.js).
// The app is built with the TanStack Start Vite plugin, which emits a
// fetch-handler module instead of a runnable server, so we adapt it with
// srvx (already a runtime dependency) and honor PORT / 0.0.0.0.
import { serve } from 'srvx'
import serverEntry from './dist/server/server.js'

const port = Number(process.env.PORT) || 3000

serve({
  port,
  hostname: '0.0.0.0',
  fetch: serverEntry.fetch,
})
