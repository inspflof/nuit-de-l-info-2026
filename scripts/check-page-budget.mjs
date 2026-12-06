
import { readFile, readdir, access } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'

const budget = JSON.parse(
  await readFile(
    new URL('../src/features/library/pageBudget.json', import.meta.url),
  ),
).bytes

const client = new URL('../dist/client/', import.meta.url)
const files = await readdir(client, {
  recursive: true,
  withFileTypes: true,
})

let assets = 0

for (const file of files) {
  if (!file.isFile()) continue

  const body = await readFile(`${file.parentPath}/${file.name}`)

  // Nginx serves scripts and styles with gzip level 1.
  assets += /\.(css|js)$/.test(file.name)
    ? gzipSync(body, { level: 1 }).length
    : body.length
}

// Reserve room for the HTML document, server data and HTTP headers.
const documentReserve = 80000
const maximum = assets + documentReserve

console.log(
  `Budget des pages : ${maximum} / ${budget} octets (ensemble des ressources et réserve de ${documentReserve} octets).`,
)

if (maximum > budget) {
  process.exitCode = 1
}

const shellPath = new URL('../dist/client/_shell.html', import.meta.url)

let isSpaBuild = true

try {
  await access(shellPath)
} catch {
  isSpaBuild = false
}

if (isSpaBuild) {
  // GitHub Pages: verify the static SPA shell.
  const shell = await readFile(shellPath)

  if (shell.byteLength > documentReserve) {
    console.error(
      `SPA shell : ${shell.byteLength} octets (réserve : ${documentReserve}).`,
    )
    process.exitCode = 1
  } else {
    console.log(
      `SPA shell : ${shell.byteLength} / ${documentReserve} octets.`,
    )
  }
} else {
  // Docker: preserve the existing SSR route checks.
  const { default: server } = await import('../dist/server/server.js')

  const gallery = '/room/7c42'
  const shelf = `${gallery}/shelf/2`
  const volume = `${shelf}/book/81`

  const pages = [
    '/',
    '/atlas',
    '/a-propos',
    '/recherche?q=cafe',
    gallery,
    shelf,
    volume,
    `${volume}/page/1`,
    `${volume}/page/fragment-63616665`,
    '/adresse-inconnue',
  ]

  for (const path of pages) {
    const response = await server.fetch(
      new Request(`http://localhost${path}`, {
        headers: { accept: 'text/html' },
      }),
    )

    const expectedStatus = path === '/adresse-inconnue' ? 404 : 200
    const body = await response.arrayBuffer()

    if (
      response.status !== expectedStatus ||
      body.byteLength > documentReserve
    ) {
      console.error(
        `${path} : HTTP ${response.status}, ${body.byteLength} octets (réserve : ${documentReserve}).`,
      )
      process.exitCode = 1
    }
  }
}
