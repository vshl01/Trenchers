import { useEffect, useState } from 'react'

/**
 * Delays a boolean flip until after first paint + idle window.
 * Keeps heavy components (WebGL canvas) out of the LCP critical path.
 */
export function useIdleMount(delayMs = 200) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    let idleId: number | null = null
    let timeoutId: number | null = null

    const commit = () => {
      if (!cancelled) setReady(true)
    }

    timeoutId = window.setTimeout(() => {
      if (cancelled) return
      const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback
      if (ric) {
        idleId = ric(commit, { timeout: 800 })
      } else {
        commit()
      }
    }, delayMs)

    return () => {
      cancelled = true
      if (timeoutId) clearTimeout(timeoutId)
      const cic = (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback
      if (idleId && cic) cic(idleId)
    }
  }, [delayMs])

  return ready
}
