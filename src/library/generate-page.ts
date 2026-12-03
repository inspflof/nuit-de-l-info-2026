const alphabet = 'abcdefghijklmnopqrstuvwxyz ,.'
const linesPerPage = 40
const charactersPerLine = 80
const pageLength = linesPerPage * charactersPerLine
const byteValues = 256
const limit = byteValues - (byteValues % alphabet.length)

export async function generatePage(
  roomId: string,
  shelfId: string,
  bookId: string,
  page: number,
): Promise<string> {
  const address = `babel-v1/${roomId}/${shelfId}/${bookId}/${page}`
  const encoder = new TextEncoder()
  let text = ''

  for (let block = 0; text.length < pageLength; block++) {
    const input = encoder.encode(`${address}/${block}`)
    const hash = await crypto.subtle.digest('SHA-256', input)

    for (const byte of new Uint8Array(hash)) {
      if (byte >= limit) continue
      text += alphabet[byte % alphabet.length]
      if (text.length === pageLength) break
    }
  }

  return Array.from({ length: linesPerPage }, (_, line) => {
    const start = line * charactersPerLine
    return text.slice(start, start + charactersPerLine)
  }).join('\n')
}
