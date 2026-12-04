export type Page = {
  id: string
  label: string
  number: number
  text: string
}

export type PageSpread = {
  current: Page
  previous?: Page
}

export function finishPageTurn(spread: PageSpread, finished: Page): PageSpread {
  // A page ID can recur when the reader quickly turns back to the same page.
  return spread.current === finished ? { current: spread.current } : spread
}
