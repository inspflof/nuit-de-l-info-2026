import { useMatch, useRouter } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import budget from './pageBudget.json'

const storageKey = 'babel-transferred-bytes'
const formatter = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 })

function kilobytes(bytes: number) {
  return `${formatter.format(bytes / 1000)} ko`
}

function savedTotal() {
  try {
    const total = Number(sessionStorage.getItem(storageKey))
    return Number.isSafeInteger(total) && total >= 0 ? total : 0
  } catch {
    return 0
  }
}

export function TransferMeter() {
  const router = useRouter()
  const textBytes = useMatch({
    from: '/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId',
    shouldThrow: false,
    select: match => match.loaderData?.textBytes,
  })
  const [usage, setUsage] = useState<{ page: number; total: number }>()
  const supported = typeof PerformanceObserver !== 'undefined'
    && PerformanceObserver.supportedEntryTypes?.includes('resource')
    && PerformanceObserver.supportedEntryTypes?.includes('navigation')

  useEffect(() => {
    if (!supported) return

    let total = savedTotal()
    let page = 0
    let pageStart = 0
    let lastLocation = router.state.location

    function update() {
      setUsage({ page, total })
      try {
        sessionStorage.setItem(storageKey, String(total))
      } catch {
        // Keep measuring in memory when the browser blocks storage.
      }
    }

    function measure(entries: PerformanceEntry[]) {
      for (const entry of entries as PerformanceResourceTiming[]) {
        total += entry.transferSize
        if (entry.startTime >= pageStart) page += entry.transferSize
      }
      update()
    }

    const observer = new PerformanceObserver(list => measure(list.getEntries()))
    observer.observe({ type: 'navigation', buffered: true })
    observer.observe({ type: 'resource', buffered: true })

    const unsubscribe = router.subscribe('onBeforeNavigate', ({ toLocation }) => {
      if (lastLocation.pathname === toLocation.pathname && lastLocation.searchStr === toLocation.searchStr) return

      measure(observer.takeRecords())
      lastLocation = toLocation
      page = 0
      pageStart = performance.now()
      update()
    })

    const flush = () => measure(observer.takeRecords())
    window.addEventListener('pagehide', flush)

    return () => {
      observer.disconnect()
      unsubscribe()
      window.removeEventListener('pagehide', flush)
    }
  }, [router, supported])

  return (
    <aside className="transfer-meter" aria-label="Poids des pages">
      {textBytes !== undefined && <span>Texte <strong>{kilobytes(textBytes)}</strong></span>}
      <span>Réseau <strong>{usage ? kilobytes(usage.page) : '—'}</strong></span>
      <span>Session <strong>{usage ? kilobytes(usage.total) : '—'}</strong></span>
      <span>Seuil <strong>{kilobytes(budget.bytes)}</strong></span>
    </aside>
  )
}
