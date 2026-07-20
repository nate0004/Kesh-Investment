import { useEffect, useRef, useState } from 'react'

// Faint "live market" grid that tiles the background: a cell per ticker with a
// random percentage that refreshes every 2s. Designed to adapt to the page:
//  - palette-matched (muted labels, accent green / red percentages)
//  - radial-masked so it never sits directly behind the centered reading text
//  - scroll-aware: most present in the open hero, fading behind dense scenes.

const TICKERS = [
  'EUR/USD',
  'BTC/USD',
  'SPX',
  'GBP/USD',
  'ETH/USD',
  'NDX',
  'USD/JPY',
  'GOLD',
  'US10Y',
  'DAX',
  'WTI',
  'XAU/USD',
]

const UP = 'var(--brand)'
const DOWN = 'var(--danger)'
const LABEL = 'var(--text-muted)' // matches the site's secondary text colour

const CELL_W = 150
const CELL_H = 84
const UPDATE_MS = 2000

// Opacity is driven by scroll: strongest in the hero, but stays clearly
// visible all the way down the page.
const OPACITY_TOP = 0.24
const OPACITY_MIN = 0.15

// Two masks, intersected:
//  - radial: protect a small centre (behind headlines), reveal the sides
//  - right falloff: dim the right edge, where the world-map hubs cluster
const MASK_RADIAL =
  'radial-gradient(120% 120% at 50% 40%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 16%, rgba(0,0,0,1) 44%)'
const MASK_RIGHT =
  'linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.35) 100%)'
const MASK = `${MASK_RADIAL}, ${MASK_RIGHT}`

const randPct = (): number => Math.random() * 5 - 2.5
const makeValues = (n: number): number[] => Array.from({ length: n }, randPct)

const fmt = (v: number): string => (v >= 0 ? '+' : '') + v.toFixed(2) + '%'

export default function MarketGrid() {
  const ref = useRef<HTMLDivElement>(null)
  const [dims, setDims] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }))

  useEffect(() => {
    const onResize = () => setDims({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Scroll-driven opacity, applied directly to the node (no re-render, and so
  // the 2s value refresh never clobbers it — opacity is intentionally NOT in JSX).
  useEffect(() => {
    const apply = () => {
      const el = ref.current
      if (!el) return
      const h = window.innerHeight || 1
      const f = Math.min(1, window.scrollY / h)
      el.style.opacity = String(OPACITY_TOP - (OPACITY_TOP - OPACITY_MIN) * f)
    }
    apply()
    window.addEventListener('scroll', apply, { passive: true })
    return () => window.removeEventListener('scroll', apply)
  }, [])

  const cols = Math.max(1, Math.ceil(dims.w / CELL_W))
  const rows = Math.max(1, Math.ceil(dims.h / CELL_H))
  const count = cols * rows

  const [values, setValues] = useState<number[]>(() => makeValues(count))

  useEffect(() => {
    setValues(makeValues(count))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const id = window.setInterval(() => setValues(makeValues(count)), UPDATE_MS)
    return () => window.clearInterval(id)
  }, [count])

  return (
    <div
      ref={ref}
      aria-hidden
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
        overflow: 'hidden',
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridAutoRows: `${CELL_H}px`,
        fontFamily: "'General Sans',ui-sans-serif,system-ui,sans-serif",
        maskImage: MASK,
        maskComposite: 'intersect',
        WebkitMaskImage: MASK,
        WebkitMaskComposite: 'source-in',
      }}
    >
      {values.map((v, i) => {
        const up = v >= 0
        return (
          <div
            key={i}
            style={{
              borderRight: '1px solid rgba(255,255,255,0.35)',
              borderBottom: '1px solid rgba(255,255,255,0.35)',
              padding: '12px 14px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 5,
              minWidth: 0,
            }}
          >
            <span
              style={{
                fontSize: 10.5,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: LABEL,
                whiteSpace: 'nowrap',
              }}
            >
              {TICKERS[i % TICKERS.length]}
            </span>
            <span
              style={{
                fontFamily: 'ui-monospace,Menlo,Consolas,monospace',
                fontSize: 15,
                fontWeight: 600,
                fontVariantNumeric: 'tabular-nums',
                color: up ? UP : DOWN,
              }}
            >
              {fmt(v)}
            </span>
          </div>
        )
      })}
    </div>
  )
}
