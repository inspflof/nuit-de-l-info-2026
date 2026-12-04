import { expect, it } from 'vitest'
import { finishPageTurn, type Page } from './turningPageState'

it('ignore la fin d’un ancien feuilletage vers la même page', () => {
  const page: Page = { id: '128', label: '128', number: 128, text: 'page 128' }
  const next: Page = { id: '129', label: '129', number: 129, text: 'page 129' }
  const returned = { ...page }
  const spread = { current: returned, previous: next }

  expect(finishPageTurn(spread, page)).toBe(spread)
  expect(finishPageTurn(spread, returned)).toEqual({ current: returned })
})
