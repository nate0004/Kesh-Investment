// Static content + derived chart geometry, ported 1:1 from the Claude Design
// `renderVals()`. Kept in one place so the components stay presentational.

export type AccentKey = 'green' | 'ember' | 'signal'

/** Change this to recolour the whole site (matches the design's `accent` prop). */
export const ACCENT: AccentKey = 'green'

export const accentColor: string = {
  green: 'var(--brand)',
  ember: '#ffa16c',
  signal: '#479ffa',
}[ACCENT]

const up = 'var(--brand)'
const down = '#374a44'

// Equity sparkline path (shared by hero card + showcase dashboard panel).
const vals = [
  20, 24, 22, 28, 26, 32, 30, 29, 35, 38, 36, 43, 47, 45, 52, 50, 58, 63, 61,
  70, 76, 74, 84, 92,
]
const W = 900
const H = 220
const pad = 12
const min = Math.min(...vals)
const max = Math.max(...vals)
const rng = max - min || 1
const pts = vals.map(
  (v, i) =>
    [(i / (vals.length - 1)) * W, H - pad - ((v - min) / rng) * (H - pad * 2)] as const,
)
export const eqLine: string = pts
  .map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1))
  .join(' ')
export const eqArea: string = eqLine + ' L ' + W + ' ' + H + ' L 0 ' + H + ' Z'

// Monthly P&L bars (analytics panel). Three losing months are tinted `down`.
const barVals = [40, 65, 30, 80, 55, 90, 45, 70, 35, 85, 60, 95]
export interface Bar {
  h: string
  color: string
}
export const bars: Bar[] = barVals.map((v, i) => ({
  h: v + '%',
  color: i === 2 || i === 6 || i === 8 ? down : up,
}))

export interface Module {
  tag: string
  title: string
  sub: string
  body: string
  points: string[]
}
export const modules: Module[] = [
  {
    tag: 'Module 01',
    title: 'PNL Calculator',
    sub: 'Position sizing & risk',
    body: 'Calcule la bonne taille de position avant chaque trade, selon votre capital et le risque accepté — levier inclus.',
    points: [
      'Taille de position',
      'Risque en % du capital',
      'Ratio risque / rendement',
      'Multi-actifs',
    ],
  },
  {
    tag: 'Module 02',
    title: 'ORB Trading Bot',
    sub: 'Executed automatically',
    body: 'Détecte et exécute une stratégie Opening Range Breakout — sans intervention, sans émotion, 24/7.',
    points: [
      'Détection des cassures',
      'Stop-loss & take-profit',
      'Exécution 24/7',
      'Entièrement paramétrable',
    ],
  },
  {
    tag: 'Module 03',
    title: 'Trading Analytics',
    sub: 'Track, learn, improve',
    body: 'Le journal et le tableau de bord qui transforment chaque trade en donnée exploitable pour progresser.',
    points: [
      'Journal de trading',
      'Win rate & R:R moyen',
      'Rapports détaillés',
      'Décisions data-driven',
    ],
  },
]

export interface Stat {
  to: number
  dec: number
  pre: string
  suf: string
  display: string
  color: string
  label: string
  note: string
}
export const stats: Stat[] = [
  {
    to: 58,
    dec: 0,
    pre: '',
    suf: ' %',
    display: '0 %',
    color: 'var(--text)',
    label: 'Win rate moyen',
    note: 'sur les comptes journalisés',
  },
  {
    to: 1.9,
    dec: 1,
    pre: '',
    suf: '',
    display: '0',
    color: 'var(--text)',
    label: 'R:R moyen',
    note: 'risque pour rendement',
  },
  {
    to: 142,
    dec: 0,
    pre: '',
    suf: '',
    display: '0',
    color: 'var(--text)',
    label: 'Trades journalisés',
    note: 'analysés et catégorisés',
  },
  {
    to: 18.4,
    dec: 1,
    pre: '+',
    suf: ' %',
    display: '0 %',
    color: 'var(--brand)',
    label: 'Performance',
    note: 'courbe de capital cumulée',
  },
]

export interface Testimonial {
  quote: string
  name: string
  role: string
  initials: string
  top: string
  left: string
  rot: string
  /** Numeric resting tilt (deg) used by the pinned-board scroll animation. */
  rotNum: number
}
const rawTestimonials: Omit<Testimonial, 'rotNum'>[] = [
  {
    quote:
      'Depuis que je calcule ma taille de position avant chaque trade, je dors enfin tranquille.',
    name: 'Karim B.',
    role: 'Day trader · Crypto',
    initials: 'KB',
    top: '2%',
    left: '4%',
    rot: '-5deg',
  },
  {
    quote:
      "Le bot ORB exécute pendant que je dors. Mes setups ne m'échappent plus.",
    name: 'Léa M.',
    role: 'Swing trader · Forex',
    initials: 'LM',
    top: '6%',
    left: '58%',
    rot: '4deg',
  },
  {
    quote:
      'Le journal m\'a montré où je perdais vraiment. Mon process a changé du tout au tout.',
    name: 'Thomas R.',
    role: 'Trader actif · Indices',
    initials: 'TR',
    top: '52%',
    left: '10%',
    rot: '3deg',
  },
  {
    quote:
      "On a standardisé nos règles sur toute la communauté. C'est devenu un vrai métier.",
    name: 'Asalis Desk',
    role: 'Prop desk',
    initials: 'AD',
    top: '48%',
    left: '62%',
    rot: '-4deg',
  },
]
export const testimonials: Testimonial[] = rawTestimonials.map((t) => ({
  ...t,
  rotNum: parseFloat(t.rot) || 0,
}))

export const echoes: string[] = [
  'Win rate 58 %',
  'R:R 2,4',
  'BTC +2,4 %',
  'Stop-loss',
  'ORB · BUY',
  'Risque 1 %',
  '+18,4 %',
  '142 trades',
  'Discipline',
]
