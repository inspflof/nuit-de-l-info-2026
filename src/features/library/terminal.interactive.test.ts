import { spawn, spawnSync } from 'node:child_process'
import { once } from 'node:events'
import { createServer } from 'node:http'
import { expect, it } from 'vitest'
import terminalScript from './terminal.sh?raw'
import { terminalResponse } from './terminal.server'

const hasPseudoTerminal = process.platform === 'linux'
  && ['script', 'bash', 'curl'].every(command => spawnSync(command, ['--version']).status === 0)

it.skipIf(!hasPseudoTerminal)('parcourt la bibliothèque depuis une seule session Bash', async () => {
  const server = createServer(async (req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost')
    const response = url.pathname === '/terminal'
      ? new Response(terminalScript)
      : terminalResponse(new Request(url), url)
    res.writeHead(response.status, Object.fromEntries(response.headers))
    res.end(await response.text())
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')

  let session: ReturnType<typeof spawn> | undefined
  try {
    const address = server.address()
    if (!address || typeof address === 'string') throw new Error('Port du serveur introuvable')

    const site = `http://127.0.0.1:${address.port}`
    session = spawn('script', ['-qec', `curl -fsS ${site}/terminal | bash -s -- ${site}`, '/dev/null'], {
      timeout: 4000,
    })
    let output = ''
    session.stdout?.setEncoding('utf8').on('data', chunk => { output += chunk })
    session.stdin?.end(['r', '999', '1', '2', '2', '1', '2', 's', 'Café de Babel', '1', 'r', 'a', 'q', ''].join('\n'))

    const [exitCode] = await once(session, 'close')
    expect(exitCode, output).toBe(0)
    expect(output).toContain('Vous êtes au début de la navigation.')
    expect(output).toContain('Choisissez un numéro du menu.')
    expect(output).toContain('Galerie 7c42')
    expect(output).toContain('Rayonnage 2')
    expect(output).toContain('Les chambres du silence')
    expect(output).toContain('Page 1')
    expect(output).toContain('Page 2')
    expect(output).toMatch(/Page [1-9]\d* octets \| Session [1-9]\d* octets/)
    expect(output).toMatch(/Page 0 octets \| Session [1-9]\d* octets/)
    expect(output).toMatch(/\r?\ncafe de babel/)
    expect(output.match(/Fragment trouvé « cafe de babel »/g)).toHaveLength(2)
    expect(output.match(/1\. Entrer dans la bibliothèque/g)).toHaveLength(2)
  } finally {
    session?.kill()
    server.close()
  }
})
