import { describe, expect, it } from 'vitest'
import { pageAddress } from './pageAddress'

describe('cote de lecture', () => {
  it('conserve la clé des adresses existantes', () => {
    expect(pageAddress('r', 's', 'b', 'p')).toBe('room=r|shelf=s|book=b|page=p')
  })

  it('distingue deux adresses contenant des séparateurs dans leurs identifiants', () => {
    const first = pageAddress('r|shelf=s', 't', 'b', 'p')
    const second = pageAddress('r', 's|shelf=t', 'b', 'p')

    expect(first).not.toBe(second)
    expect(first).not.toBe(pageAddress('r', 's', 'b', 'p'))
  })
})
