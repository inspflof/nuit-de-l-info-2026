import { notFound } from '@tanstack/react-router'

export const roomCount = 12
export const shelfCount = 4
export const bookCount = 32
export const pageCount = 410

export function isCatalogNumber(value: string, count: number) {
  return /^[1-9]\d*$/.test(value) && Number(value) <= count
}

export function requireCatalogNumber(value: string, count: number) {
  if (!isCatalogNumber(value, count)) throw notFound()
}

export function catalogNumbers(count: number) {
  return Array.from({ length: count }, (_, index) => String(index + 1))
}

export function formatNumber(value: string, digits = 2) {
  return value.padStart(digits, '0')
}
