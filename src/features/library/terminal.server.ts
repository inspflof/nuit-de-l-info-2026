import shelfArt from '../book/shelfArt.json'
import { fragmentFromPageId, fragmentPageId, FRAGMENT_LIMIT, normalizeFragment } from '../page/fragment'
import { generatePage } from '../page/generatePage.server'
import { MAX_ADDRESS_LENGTH, pageAddress } from '../page/pageAddress'
import { createLibraryIndex, ENTRY_ROOM, FEATURED_BOOK, neighboringRoom, PAGE_COUNT, WALLS } from './catalogue'

const entry = `/room/${ENTRY_ROOM}`
const searchExample = "/recherche?q=les%20chambres%20du%20silence"

function terminalPage(url: URL): { body: string; status?: number } {
  const path = url.pathname.replace(/\/$/, '') || '/'
  switch (path) {
    case '/': {
      const menu = `Entrer dans la bibliothèque  ${entry}
Atlas des galeries           /atlas
Chercher un fragment         ${searchExample}
À propos                     /a-propos`
      if (url.searchParams.get('format') === 'menu') return { body: menu }

      return { body: `Pour lancer la navigation interactive, remplacez ADRESSE_DU_SITE par la même adresse :
  curl -fsS ADRESSE_DU_SITE/terminal | bash -s -- ADRESSE_DU_SITE

${menu}` }
    }
    case '/atlas':
      return { body: ['Atlas des galeries', '', `Galerie ${ENTRY_ROOM}  ${entry}`,
        ...createLibraryIndex().map(id => `Galerie ${id.slice(-8)}  /room/${id}`)].join('\n') }
    case '/a-propos':
      return { body: `Inspirée de la nouvelle de Jorge Luis Borges, cette bibliothèque a été créée pour la Nuit de l’Info 2026.
Dans la fiction, elle rassemble toutes les combinaisons possibles d’un même alphabet. On pourrait y lire l’histoire entière de l’humanité, passée, présente et future.

Notre bibliothèque interactive reprend cette idée pour aborder le musée des réussites de l’humanité. Ses galeries invitent à imaginer les récits des découvertes, des inventions et des aventures collectives de 2006 à 2046.

Chaque galerie comporte quatre murs et deux passages. Chaque volume compte ${PAGE_COUNT} pages.
Une même adresse produit toujours le même texte.

Entrer dans la bibliothèque  ${entry}
Chercher un fragment         ${searchExample}` }
    case '/recherche': {
      const query = url.searchParams.get('q') ?? ''
      if (!query) return { body: `Chercher un fragment de ${FRAGMENT_LIMIT} caractères au maximum.\nExemple  ${searchExample}` }
      const fragment = normalizeFragment(query)
      if (!fragment) {
        return { status: 400, body: 'Utilisez des lettres, des espaces, des virgules ou des points.' }
      }
      return { body: `Fragment trouvé « ${fragment} »\nLire la page  ${entry}/shelf/2/book/${FEATURED_BOOK}/page/${fragmentPageId(fragment)}` }
    }
  }

  const match = /^\/room\/([^/]+)(?:\/shelf\/([^/]+)(?:\/book\/([^/]+)(?:\/page\/([^/]+))?)?)?$/.exec(path)
  if (!match) return { status: 404, body: 'Adresse introuvable.\nAccueil  /' }

  const [, room, shelf, book, page] = match
  const roomPath = `/room/${room}`
  if (!shelf) {
    return { body: [
      `Galerie ${room}`, '',
      ...WALLS.map(id => `Mur ${id}         ${roomPath}/shelf/${id}`),
      `Passage nord  /room/${neighboringRoom(decodeURIComponent(room), 1)}`,
      `Passage sud   /room/${neighboringRoom(decodeURIComponent(room), -1)}`,
      'Atlas         /atlas',
    ].join('\n') }
  }

  const shelfPath = `${roomPath}/shelf/${shelf}`
  if (!book) {
    return { body: [
      `Rayonnage ${shelf}`, `Retour à la galerie  ${roomPath}`, '',
      `Les chambres du silence  ${shelfPath}/book/${FEATURED_BOOK}`,
      ...shelfArt.flatMap(({ spines }, row) => spines.map(({ title }, column) =>
        `${title}  ${shelfPath}/book/${row * 32 + column + 1}`)),
    ].join('\n') }
  }

  const bookPath = `${shelfPath}/book/${book}`
  const bookTitle = book === FEATURED_BOOK ? 'Les chambres du silence' : `Volume ${book}`
  if (!page) {
    return { body: `${bookTitle}\n\nPages 1 à ${PAGE_COUNT}\nPremière page  ${bookPath}/page/1\nDernière page  ${bookPath}/page/${PAGE_COUNT}\nRayonnage      ${shelfPath}` }
  }

  const pageId = decodeURIComponent(page)
  const address = pageAddress(decodeURIComponent(room), decodeURIComponent(shelf), decodeURIComponent(book), pageId)
  if (address.length > MAX_ADDRESS_LENGTH) return { status: 404, body: 'Adresse de page trop longue.\nAccueil  /' }

  const fragment = fragmentFromPageId(pageId)
  const content = fragment + generatePage(address).slice(fragment.length)
  const number = /^[1-9]\d{0,2}$/.test(pageId) ? Number(pageId) : 0
  const lines = [
    bookTitle, fragment ? 'Page du fragment' : `Page ${page}`, '', content, '',
    `Sommaire         ${bookPath}`,
  ]
  if (number > 1 && number <= PAGE_COUNT) lines.push(`Page précédente  ${bookPath}/page/${number - 1}`)
  if (number > 0 && number < PAGE_COUNT) lines.push(`Page suivante    ${bookPath}/page/${number + 1}`)
  return { body: lines.join('\n') }
}

export function terminalResponse(request: Request, url: URL) {
  let result: ReturnType<typeof terminalPage>
  try {
    result = terminalPage(url)
  } catch (error) {
    if (!(error instanceof URIError)) throw error
    result = { status: 400, body: 'Adresse mal encodée.\nAccueil  /' }
  }

  return new Response(request.method === 'HEAD' ? null : `La Bibliothèque de Babel\n\n${result.body}\n`, {
    status: result.status,
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  })
}
