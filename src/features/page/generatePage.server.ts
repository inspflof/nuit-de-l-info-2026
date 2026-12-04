import { createHash } from 'node:crypto'

export const MAX_ADDRESS_LENGTH = 1024

const ALPHABET = "abcdefghijklmnopqrstuvwxyz ,."
const LINES = 40
const COLS = 80

function seedFromString(input: string): number {
  const digest = createHash("sha256").update(input, "utf8").digest();
  return digest.readUInt32BE(0);
}

function createMulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generatePage(canonicalKey: string): string {
  const rng = createMulberry32(seedFromString(canonicalKey));
  const totalChars = LINES * COLS;
  const alphabetLength = ALPHABET.length;

  let chars = "";
  for (let i = 0; i < totalChars; i++) {
    const idx = Math.floor(rng() * alphabetLength);
    chars += ALPHABET[idx];
  }

  const lines: string[] = [];
  for (let i = 0; i < totalChars; i += COLS) {
    lines.push(chars.slice(i, i + COLS));
  }

  return lines.join("\n");
}
