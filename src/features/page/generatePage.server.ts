import { createHash } from 'node:crypto'
import { generatePageFromSeed } from './generatePage'

export function generatePage(canonicalKey: string) {
  const digest = createHash('sha256').update(canonicalKey, 'utf8').digest()
  return generatePageFromSeed(digest.readUInt32BE(0))
}
