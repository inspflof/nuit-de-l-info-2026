import { v7 as uuidv7 } from 'uuid'

export const PAGE_COUNT = 410
export const FEATURED_BOOK = '81'
export const ENTRY_ROOM = '7c42'
export const WALLS = ['1', '2', '3', '4']

export function parsePageSelection(value: unknown) {
  const page = typeof value === 'string' ? Number(value) : NaN
  return Number.isInteger(page) && page >= 1 && page <= PAGE_COUNT ? String(page) : undefined
}

export function numberLabel(id: string) {
  return id.length < 2 ? id.padStart(2, '0') : id.slice(-8)
}

export function neighboringRoom(roomId: string, direction: -1 | 1) {
  if (!/^[\da-f]{4}$/i.test(roomId)) return direction === 1 ? ENTRY_ROOM : '7c41'

  return ((Number.parseInt(roomId, 16) + direction + 65536) % 65536)
    .toString(16)
    .padStart(4, '0')
}

export function createLibraryIndex() {
  return Array.from({ length: 50 }, () => uuidv7())
}
