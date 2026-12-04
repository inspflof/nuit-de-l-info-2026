import { describe, expect, it } from 'vitest'
import { FEATURED_BOOK, ENTRY_ROOM, PAGE_COUNT } from './catalogue'
import { terminalResponse } from './terminal.server'
import { generatePage } from '../page/generatePage.server'
import { pageAddress } from '../page/pageAddress'

const room = `/room/${ENTRY_ROOM}`
const shelf = `${room}/shelf/2`
const book = `${shelf}/book/${FEATURED_BOOK}`

function request(path: string, method = 'GET') {
  const url = new URL(path, 'http://localhost')
  return terminalResponse(new Request(url, { method }), url)
}

describe('La bibliothèque en texte brut', () => {
  it('indique comment lancer le terminal depuis l’accueil', async () => {
    const response = request('/')
    expect(response.headers.get('content-type')).toBe('text/plain; charset=utf-8')
    expect(await response.text()).toContain('/terminal | bash -s --')
    const menu = await request('/?format=menu').text()
    expect(menu).toContain(room)
    expect(menu).not.toContain('bash -s')
  })

  it('propose des galeries, les quatre murs, deux passages et les volumes', async () => {
    expect(await request('/atlas').text()).toMatch(/Galerie [\da-f]+ +\/room\/[\da-f-]{36}/)
    const gallery = await request(room + '/').text()
    for (const id of [1, 2, 3, 4]) {
      expect(gallery).toContain(`${room}/shelf/${id}`)
    }
    expect(gallery).toContain('/room/7c43')
    expect(gallery).toContain('/room/7c41')

    const volumes = await request(shelf).text()
    expect(volumes).toContain(shelf + '/book/1')
    expect(volumes).toContain(book)
    expect(await request('/a-propos').text()).toContain('Jorge Luis Borges')
  })

  it('affiche le texte généré à partir de la même adresse que la version web', async () => {
    const page = await request(book + '/page/2').text()
    const content = generatePage(pageAddress(ENTRY_ROOM, '2', FEATURED_BOOK, '2'))
    expect(page).toContain(content)
    expect(content.split('\n')).toHaveLength(40)
    expect(page).toContain(book + '/page/1')
    expect(page).toContain(book + '/page/3')
  })

  it('gère la première et la dernière page du volume', async () => {
    const summary = await request(book).text()
    expect(summary).toContain(book + '/page/1')
    expect(summary).toContain(book + '/page/' + PAGE_COUNT)
    expect(await request(book + '/page/1').text()).not.toContain('Page précédente')
    expect(await request(book + '/page/' + PAGE_COUNT).text()).not.toContain('Page suivante')
  })

  it('normalise un fragment saisi et permet de retrouver sa page', async () => {
    expect(await request('/recherche').text()).toContain('80 caractères')
    const result = await request('/recherche?q=' + encodeURIComponent('  Café de Babel  ')).text()
    expect(result).toContain('Fragment trouvé « cafe de babel »')
    const found = result.match(/Lire la page +([^\s]+)/)
    expect(found).not.toBeNull()
    await expect(request(found![1]).text()).resolves.toMatch(/\ncafe de babel/)
  })

  it.each([
    ['/recherche?q=123', 400],
    ['/inconnue', 404],
    ['/room/%FF', 400],
    [book + '/page/' + 'a'.repeat(1024), 404],
  ])('renvoie le statut attendu pour une adresse invalide (%#)', (path, status) => {
    expect(request(path).status).toBe(status)
  })

  it('renvoie les en-têtes sans corps pour HEAD', async () => {
    const response = request(book, 'HEAD')
    expect(response.status).toBe(200)
    expect(response.headers.get('content-type')).toContain('text/plain')
    expect(await response.text()).toBe('')
  })
})
