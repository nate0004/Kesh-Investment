import { useEffect, useRef } from 'react'
import { MAP_ASPECT, arcs, hubs, project } from '../capitalFlowData'
import worldDots from '../worldDots.json'

const DOTS = worldDots as [number, number][]
const HUB_PTS = hubs.map((h) => project(h.lat, h.lng))

function hexToRgb(hex: string): [number, number, number] {
  const m = hex.trim().replace('#', '')
  const v = m.length === 3 ? m.split('').map((c) => c + c).join('') : m
  const n = parseInt(v, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

// Quadratic Bézier point at t.
function quad(p0: number, c: number, p1: number, t: number): number {
  const u = 1 - t
  return u * u * p0 + 2 * u * t * c + t * t * p1
}

/**
 * Animated "Global Capital Flow" map — a dotted world (canvas) with glowing
 * arcs and slow flow particles between financial hubs. Replaces the old video
 * background. Calm/ambient motion, subtle scroll parallax, respects
 * prefers-reduced-motion, and pauses when the tab is hidden.
 */
export default function CapitalFlowMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const accentVar = getComputedStyle(document.documentElement)
      .getPropertyValue('--accent')
      .trim()
    const [ar, ag, ab] = hexToRgb(accentVar || 'var(--brand)')
    const accent = (a: number) => `rgba(${ar},${ag},${ab},${a})`

    let W = 0
    let H = 0
    let dpr = 1
    // Layout: where the unit map is drawn on screen (CSS px).
    let drawW = 0
    let drawH = 0
    let baseOx = 0
    let baseOy = 0

    function layout() {
      W = window.innerWidth
      H = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas!.width = Math.round(W * dpr)
      canvas!.height = Math.round(H * dpr)
      canvas!.style.width = W + 'px'
      canvas!.style.height = H + 'px'
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      // Fit: at least 72% of viewport height, never narrower than full width.
      const s = Math.max(W / MAP_ASPECT, H * 0.72)
      drawW = s * MAP_ASPECT
      drawH = s
      baseOx = (W - drawW) / 2
      baseOy = (H - drawH) / 2
    }

    const dotSize = () => Math.min(2.1, Math.max(0.9, drawW / 1000))

    // Draw one full frame. `t` is seconds; parallax derived from scroll.
    function draw(t: number) {
      ctx!.clearRect(0, 0, W, H)

      const max = document.documentElement.scrollHeight - H
      const frac = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      const px = reduce ? 0 : (0.5 - frac) * 60
      const py = reduce ? 0 : (frac - 0.5) * 40
      const ox = baseOx + px
      const oy = baseOy + py

      const sx = (nx: number) => ox + nx * drawW
      const sy = (ny: number) => oy + ny * drawH

      // 1) Land dots.
      const ds = dotSize()
      ctx!.fillStyle = 'rgba(255,255,255,0.17)'
      for (let i = 0; i < DOTS.length; i++) {
        ctx!.fillRect(sx(DOTS[i][0]) - ds / 2, sy(DOTS[i][1]) - ds / 2, ds, ds)
      }

      // 2) Arcs + flow particles.
      ctx!.lineWidth = 1.3
      for (let i = 0; i < arcs.length; i++) {
        const a = HUB_PTS[arcs[i][0]]
        const b = HUB_PTS[arcs[i][1]]
        const x0 = sx(a.x)
        const y0 = sy(a.y)
        const x1 = sx(b.x)
        const y1 = sy(b.y)
        // Control point: midpoint lifted upward, scaled by span.
        const cxp = (x0 + x1) / 2
        const cyp = (y0 + y1) / 2 - Math.hypot(x1 - x0, y1 - y0) * 0.22 - 18

        // Arcs gently "breathe" in brightness so the network feels alive.
        const arcA = reduce ? 0.22 : 0.24 + 0.14 * Math.sin(t * 0.6 + i * 0.9)
        ctx!.strokeStyle = accent(arcA)
        ctx!.beginPath()
        ctx!.moveTo(x0, y0)
        ctx!.quadraticCurveTo(cxp, cyp, x1, y1)
        ctx!.stroke()

        if (reduce) continue

        // Flow particle (+ short fading trail), staggered per arc.
        const phase = (t * 0.12 + i * 0.137) % 1
        for (let k = 0; k < 7; k++) {
          const tt = phase - k * 0.02
          if (tt < 0 || tt > 1) continue
          const ptx = quad(x0, cxp, x1, tt)
          const pty = quad(y0, cyp, y1, tt)
          const alpha = (1 - k / 7) * 0.95
          const r = k === 0 ? 3 : 2.2 - k * 0.28
          if (k === 0) {
            ctx!.shadowColor = accent(1)
            ctx!.shadowBlur = 14
          } else {
            ctx!.shadowBlur = 0
          }
          ctx!.fillStyle = accent(alpha)
          ctx!.beginPath()
          ctx!.arc(ptx, pty, Math.max(0.6, r), 0, Math.PI * 2)
          ctx!.fill()
        }
        ctx!.shadowBlur = 0
      }

      // 3) Hubs (slow pulse).
      for (let i = 0; i < HUB_PTS.length; i++) {
        const hx = sx(HUB_PTS[i].x)
        const hy = sy(HUB_PTS[i].y)
        const pulse = reduce ? 0.7 : 0.5 + 0.5 * Math.sin(t * 1.1 + i * 0.7)
        // expanding "sonar" ring
        ctx!.strokeStyle = accent(0.4 * (1 - pulse * 0.5))
        ctx!.lineWidth = 1.2
        ctx!.beginPath()
        ctx!.arc(hx, hy, 5 + pulse * 5, 0, Math.PI * 2)
        ctx!.stroke()
        // glowing core
        ctx!.shadowColor = accent(1)
        ctx!.shadowBlur = 16
        ctx!.fillStyle = accent(0.6 + pulse * 0.4)
        ctx!.beginPath()
        ctx!.arc(hx, hy, 3, 0, Math.PI * 2)
        ctx!.fill()
        ctx!.shadowBlur = 0
      }
    }

    let raf = 0
    let running = true
    const start = performance.now()

    function frame(now: number) {
      if (!running) return
      draw((now - start) / 1000)
      raf = requestAnimationFrame(frame)
    }

    function onResize() {
      layout()
      draw(performance.now() - start)
    }

    function onVisibility() {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(raf)
      } else if (!reduce && !running) {
        running = true
        raf = requestAnimationFrame(frame)
      }
    }

    layout()
    draw(0) // paint an initial frame immediately (no blank flash, no rAF dependency)
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)

    if (!reduce) raf = requestAnimationFrame(frame)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: -1, overflow: 'hidden', background: 'var(--bg)' }}>
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
      {/* Legibility overlays — gentle vertical wash + edge vignette. */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg,rgba(11,11,11,0.38) 0%,rgba(11,11,11,0.22) 42%,rgba(11,11,11,0.48) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(120% 95% at 50% 42%,transparent 55%,rgba(0,0,0,0.5) 100%)',
        }}
      />
    </div>
  )
}
