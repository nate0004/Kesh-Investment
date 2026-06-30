// Reusable scroll-animation primitives for the KeshTrading scroll story.
// Thin, composable wrappers over GSAP + ScrollTrigger so every scene is built
// from the same vocabulary (reveal, parallax, float, count, pin-scrub).
// Ported from the Claude Design `scroll-fx.js`; GSAP now comes from npm.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type El = gsap.TweenTarget

interface RevealOpts {
  trigger?: gsap.DOMTarget
  y?: number
  dur?: number
  delay?: number
  start?: string
}
interface ParallaxOpts {
  dist?: number
  trigger?: gsap.DOMTarget
  start?: string
  end?: string
  axis?: 'x' | 'y'
}
interface FloatOpts {
  amp?: number
  dur?: number
  delay?: number
  rot?: number
}
interface CountOpts {
  to: number
  dec?: number
  pre?: string
  suf?: string
  dur?: number
  start?: string
}
interface PinScrubOpts {
  trigger: gsap.DOMTarget
  pin?: gsap.DOMTarget | boolean
  end?: string
  scrub?: number | boolean
  start?: string
}

export interface Fx {
  gsap: typeof gsap
  ScrollTrigger: typeof ScrollTrigger
  revealUp(el: El, opts?: RevealOpts): gsap.core.Tween
  revealGroup(els: El, opts?: RevealOpts & { stagger?: number }): gsap.core.Tween
  parallax(el: El, opts?: ParallaxOpts): gsap.core.Tween
  floatLoop(el: El, opts?: FloatOpts): gsap.core.Timeline
  countUp(el: HTMLElement, opts: CountOpts): gsap.core.Tween
  pinScrub(opts: PinScrubOpts): gsap.core.Timeline
}

export function createFx(): Fx {
  const isFr = true
  const fmt = (v: number, dec: number, pre: string, suf: string): string => {
    let n: string
    if (dec) n = v.toFixed(dec).replace('.', ',')
    else n = Math.round(v).toLocaleString(isFr ? 'fr-FR' : 'en-US')
    return (pre || '') + n + (suf || '')
  }

  return {
    gsap,
    ScrollTrigger,

    // Fade + rise a single element when it enters the viewport.
    revealUp(el, opts = {}) {
      const { trigger, y = 44, dur = 0.9, delay = 0, start = 'top 84%' } = opts
      return gsap.from(el, {
        opacity: 0,
        y,
        duration: dur,
        delay,
        ease: 'power3.out',
        scrollTrigger: { trigger: trigger ?? (el as gsap.DOMTarget), start },
      })
    },

    // Staggered reveal for a group (cards, list items).
    revealGroup(els, opts = {}) {
      const { trigger, y = 40, dur = 0.8, stagger = 0.09, start = 'top 82%' } = opts
      return gsap.from(els, {
        opacity: 0,
        y,
        duration: dur,
        ease: 'power3.out',
        stagger,
        scrollTrigger: { trigger: trigger ?? (els as gsap.DOMTarget), start },
      })
    },

    // Scrubbed parallax: element drifts as the trigger passes through the viewport.
    parallax(el, opts = {}) {
      const { dist = -90, trigger, start = 'top bottom', end = 'bottom top', axis = 'y' } = opts
      const vars: gsap.TweenVars = {
        ease: 'none',
        scrollTrigger: { trigger: trigger ?? (el as gsap.DOMTarget), start, end, scrub: true },
      }
      vars[axis] = dist
      return gsap.to(el, vars)
    },

    // Endless idle bob — gives a "floating in space" feel. Put on an inner node
    // so it never collides with a scrubbed transform on the wrapper.
    floatLoop(el, opts = {}) {
      const { amp = 14, dur = 4, delay = 0, rot = 0 } = opts
      const tl = gsap.timeline({ repeat: -1, yoyo: true, delay })
      tl.to(el, { y: `+=${amp}`, rotation: rot, duration: dur, ease: 'sine.inOut' })
      return tl
    },

    // Count a number from 0 → to when it scrolls into view.
    countUp(el, opts) {
      const { to, dec = 0, pre = '', suf = '', dur = 1.8, start = 'top 82%' } = opts
      const obj = { v: 0 }
      el.textContent = fmt(0, dec, pre, suf)
      return gsap.to(obj, {
        v: to,
        duration: dur,
        ease: 'power2.out',
        onUpdate() {
          el.textContent = fmt(obj.v, dec, pre, suf)
        },
        scrollTrigger: { trigger: el, start },
      })
    },

    // A pinned, scrubbed timeline — the backbone of each "scene".
    pinScrub(opts) {
      const { trigger, pin, end = '+=120%', scrub = 1, start = 'top top' } = opts
      return gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger,
          pin: pin ?? trigger,
          start,
          end,
          scrub,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
    },
  }
}
