export const FRAGMENT_LIMIT = 80

export function normalizeFragment(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
}

export function fragmentPageId(fragment: string) {
  return 'fragment-' + Array.from(fragment, char => char.charCodeAt(0).toString(16)).join('')
}

export function fragmentFromPageId(pageId: string) {
  const match = /^fragment-((?:[\da-f]{2}){1,80})$/.exec(pageId)
  if (!match) return ''
  const fragment = match[1].replace(/../g, byte => String.fromCharCode(Number.parseInt(byte, 16)))
  return /^[a-z ,.]+$/.test(fragment) ? fragment : ''
}
