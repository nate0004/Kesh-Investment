import { useEffect } from 'react'
import { createFx } from './scroll-fx'

const q = (sel: string) => document.querySelector<HTMLElement>(sel)
const qa = (sel: string) => Array.from(document.querySelectorAll<HTMLElement>(sel))

/**
 * Builds the seven-scene scroll story once the DOM is laid out.
 * Direct port of the Claude Design `buildScenes()` — same selectors, same
 * timeline construction — adapted to run inside a React effect.
 */
export function useScrollStory(): void {
  useEffect(() => {
    const fx = createFx()
    const { gsap, ScrollTrigger: ST } = fx
    const loops: gsap.core.Timeline[] = []

    // Defer one frame so flex layout (needed for the deck measurement) is settled.
    const raf = requestAnimationFrame(() => {
      if (!q('#sc-hero')) return

      /* ---------- SCENE 1: HERO — idle float + scrub separation in 3D ---------- */
      const floatCfg: [string, { amp: number; dur: number; rot?: number; delay?: number }][] = [
        ['.hero-floatA .fl-idle', { amp: 16, dur: 4.2, rot: -1.5 }],
        ['.hero-floatB .fl-idle', { amp: 20, dur: 5.0, rot: 1.5, delay: 0.4 }],
        ['.hero-floatC .fl-idle', { amp: 12, dur: 3.6, delay: 0.8 }],
        ['.hero-floatD .fl-idle', { amp: 18, dur: 4.6, rot: -1, delay: 0.2 }],
      ]
      floatCfg.forEach(([sel, cfg]) => {
        const el = q(sel)
        if (el) loops.push(fx.floatLoop(el, cfg))
      })

      const heroTl = fx.pinScrub({ trigger: '#sc-hero', pin: '#sc-hero', end: '+=110%', scrub: 1 })
      heroTl
        .to('.hero-bg-glow', { scale: 1.7, opacity: 0 }, 0)
        .to('.hero-grid', { opacity: 0, scale: 1.15 }, 0)
        .to('.hero-cue', { opacity: 0, duration: 0.2 }, 0)
        .to('.hero-floatA', { x: -300, y: -150, z: -260, rotateY: 22, opacity: 0 }, 0)
        .to('.hero-floatB', { x: 320, y: -110, z: -340, rotateY: -24, opacity: 0 }, 0)
        .to('.hero-floatC', { x: -250, y: 200, z: -200, rotateY: 16, opacity: 0 }, 0)
        .to('.hero-floatD', { x: 300, y: 230, z: -300, rotateY: -18, opacity: 0 }, 0)
        .to('.hero-copy', { y: -70, scale: 0.94, opacity: 0 }, 0.05)

      /* ---------- SCENE 2: SOLUTION — reveal primitives reused ---------- */
      qa('#sc-solution .rv').forEach((el, i) =>
        fx.revealUp(el, { trigger: '#sc-solution', delay: i * 0.06 }),
      )
      fx.revealGroup(qa('#sc-solution .rv-chip'), {
        trigger: '#sc-solution',
        y: 20,
        start: 'top 75%',
      })

      /* ---------- SCENE 3: FEATURES — deck stack → unstack ---------- */
      const cards = qa('#sc-features .deck-card')
      if (cards.length === 3) {
        const r0 = cards[0].getBoundingClientRect()
        const r1 = cards[1].getBoundingClientRect()
        const r2 = cards[2].getBoundingClientRect()
        const dxL = r1.left - r0.left // left card travels right to reach centre
        const dxR = r1.left - r2.left // right card travels left to reach centre
        const deckTl = fx.pinScrub({
          trigger: '#sc-features',
          pin: '#sc-features',
          end: '+=160%',
          scrub: 1,
        })
        // start: fanned stack at centre (card 1 on top) → animate OUT to the resting row.
        // explicit set+to (not .from) so ScrollTrigger.refresh() can't re-capture the
        // stacked start-state as the end-state and leave the cards stuck.
        gsap.set(cards[1], { scale: 0.9, y: 26, zIndex: 30 })
        gsap.set(cards[0], { x: dxL, y: 14, rotation: -7, scale: 0.92, zIndex: 20, transformOrigin: 'bottom center' })
        gsap.set(cards[2], { x: dxR, y: 14, rotation: 7, scale: 0.92, zIndex: 10, transformOrigin: 'bottom center' })
        gsap.set('.deck-hint', { opacity: 0, y: 16 })
        gsap.set('#sc-features h2', { opacity: 0, y: 20 })
        deckTl
          .to(cards[1], { scale: 1, y: 0 }, 0)
          .to(cards[0], { x: 0, y: 0, rotation: 0, scale: 1 }, 0)
          .to(cards[2], { x: 0, y: 0, rotation: 0, scale: 1 }, 0)
          .to('#sc-features h2', { opacity: 1, y: 0 }, 0)
          .to('.deck-hint', { opacity: 1, y: 0 }, 0.4)
      }

      /* ---------- SCENE 4: SHOWCASE — horizontal driven by vertical ---------- */
      const track = q('.show-track')
      if (track) {
        const getDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 48)
        gsap.to(track, {
          x: () => -getDist(),
          ease: 'none',
          scrollTrigger: {
            trigger: '#sc-showcase',
            start: 'top top',
            end: () => '+=' + getDist(),
            scrub: 1,
            pin: '#sc-showcase',
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
        qa('#sc-showcase .show-panel').forEach((p, i) => {
          gsap.from(p, {
            opacity: 0,
            y: 30,
            duration: 0.6,
            ease: 'power2.out',
            delay: i * 0.04,
            scrollTrigger: { trigger: '#sc-showcase', start: 'top 70%' },
          })
        })
      }

      /* ---------- SCENE 5: STATISTICS — count up + independent parallax layers ---------- */
      qa('#sc-stats .stat-num').forEach((el) => {
        const to = parseFloat(el.getAttribute('data-to') || '') || 0
        const dec = parseInt(el.getAttribute('data-dec') || '', 10) || 0
        const pre = el.getAttribute('data-pre') || ''
        const suf = el.getAttribute('data-suf') || ''
        fx.countUp(el, { to, dec, pre, suf })
      })
      fx.revealGroup(qa('#sc-stats .stat-card'), { trigger: '#sc-stats', start: 'top 70%' })
      qa('#sc-stats .rv').forEach((el) => fx.revealUp(el, { trigger: '#sc-stats', start: 'top 72%' }))
      // layers move at different speeds → depth
      const ghost = q('.stat-ghost')
      const gridBg = q('.stat-grid-bg')
      const blob = q('.stat-blob')
      if (ghost) fx.parallax(ghost, { dist: 140, trigger: '#sc-stats' })
      if (gridBg) fx.parallax(gridBg, { dist: -70, trigger: '#sc-stats' })
      if (blob) fx.parallax(blob, { dist: 220, trigger: '#sc-stats' })

      /* ---------- SCENE 6: TESTIMONIALS — slide + rotate onto a pinned board ---------- */
      const tcards = qa('#sc-testimonials .tcard')
      if (tcards.length) {
        const boardTl = fx.pinScrub({
          trigger: '#sc-testimonials',
          pin: '#sc-testimonials',
          end: '+=150%',
          scrub: 1,
        })
        const offs = [
          { x: -260, y: 80, r: -16 },
          { x: 260, y: -60, r: 14 },
          { x: -220, y: 120, r: 12 },
          { x: 240, y: 100, r: -12 },
        ]
        tcards.forEach((c, i) => {
          const o = offs[i % offs.length]
          const rest = parseFloat(c.getAttribute('data-rot') || '') || 0
          // explicit start → resting state so opacity reliably returns to 1 under scrub
          gsap.set(c, { opacity: 0, x: o.x, y: o.y, rotation: rest + o.r })
          boardTl.to(c, { opacity: 1, x: 0, y: 0, rotation: rest }, i * 0.12)
        })
        gsap.set('#sc-testimonials h2', { opacity: 0, y: 20 })
        boardTl.to('#sc-testimonials h2', { opacity: 1, y: 0 }, 0)
      }

      /* ---------- SCENE 7: CTA — echoes converge to centre, final reveals ---------- */
      const echoes = qa('#sc-cta .echo')
      if (echoes.length) {
        const scatter = [
          { x: -420, y: -200 },
          { x: 380, y: -230 },
          { x: -480, y: 40 },
          { x: 470, y: 10 },
          { x: -300, y: 220 },
          { x: 320, y: 230 },
          { x: -120, y: -280 },
          { x: 140, y: 280 },
          { x: 0, y: -120 },
        ]
        echoes.forEach((el, i) => {
          const s = scatter[i % scatter.length]
          gsap.set(el, { x: s.x, y: s.y, xPercent: -50, yPercent: -50, rotation: i % 2 ? 6 : -6 })
        })
        const ctaTl = fx.pinScrub({ trigger: '#sc-cta', pin: '#sc-cta', end: '+=130%', scrub: 1 })
        gsap.set('.cta-final', { opacity: 0, scale: 0.82 })
        gsap.set('.cta-final > *', { opacity: 0, y: 24 })
        ctaTl
          .to(echoes, { x: 0, y: 0, scale: 0.2, opacity: 0, rotation: 0, ease: 'power2.in', stagger: 0.03 }, 0)
          .to('.cta-final', { opacity: 1, scale: 1, ease: 'power2.out' }, 0.45)
          .to('.cta-final > *', { opacity: 1, y: 0, stagger: 0.05, ease: 'power2.out' }, 0.55)
      }

      ST.refresh()
      setTimeout(() => ST.refresh(), 400)
    })

    return () => {
      cancelAnimationFrame(raf)
      ST.getAll().forEach((t) => t.kill())
      loops.forEach((l) => l.kill())
    }
  }, [])
}

/** Smooth-scroll helper used by the nav (ports `scrollToId`). */
export function scrollToId(id: string): void {
  const el = document.getElementById(id)
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY - 60
  window.scrollTo({ top: y, behavior: 'smooth' })
}
