const ALPHABET = 'abcdefghijklmnopqrstuvwxyz ,.'
const LINES = 40
const COLS = 80

function createMulberry32(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let value = Math.imul(state ^ (state >>> 15), 1 | state)
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

export function generatePageFromSeed(seed: number) {
  const random = createMulberry32(seed)
  const lines: string[] = []

  for (let row = 0; row < LINES; row++) {
    let line = ''
    for (let column = 0; column < COLS; column++) {
      line += ALPHABET[Math.floor(random() * ALPHABET.length)]
    }
    lines.push(line)
  }

  return lines.join('\n')
}
