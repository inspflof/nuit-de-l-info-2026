export const FRAGMENT_LIMIT = 80

function isValidFragment(fragment: string) {
  return fragment.length <= FRAGMENT_LIMIT && /^[a-z ,.]+$/.test(fragment)
}

export function normalizeFragment(value: string) {
  const fragment = value.slice(0, FRAGMENT_LIMIT).normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
  return isValidFragment(fragment) ? fragment : ''
}

export function fragmentPageId(fragment: string) {
  return 'fragment-' + Array.from(fragment, char => char.charCodeAt(0).toString(16)).join('')
}

export function fragmentFromPageId(pageId: string) {
  const match = /^fragment-((?:[\da-f]{2})+)$/.exec(pageId)
  if (!match || match[1].length > FRAGMENT_LIMIT * 2) return ''
  const fragment = match[1].replace(/../g, byte => String.fromCharCode(Number.parseInt(byte, 16)))
  return isValidFragment(fragment) ? fragment : ''
}
