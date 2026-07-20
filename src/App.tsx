import type { CSSProperties } from 'react'
import { accentColor } from './data'
import { useScrollStory } from './useScrollStory'
import CapitalFlowMap from './components/CapitalFlowMap'
import MarketGrid from './components/MarketGrid'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Solution from './components/Solution'
import Features from './components/Features'
import Showcase from './components/Showcase'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'
import Cta from './components/Cta'
import Footer from './components/Footer'

// Expose the active accent as a CSS variable so hover rules in styles.css
// (`var(--accent)`) stay in sync with the inline `accentColor` usage.
const rootStyle: CSSProperties & { ['--accent']?: string } = {
  fontFamily: "'General Sans',ui-sans-serif,system-ui,-apple-system,sans-serif",
  background: 'transparent',
  color: 'var(--text)',
  WebkitFontSmoothing: 'antialiased',
  fontFeatureSettings: "'ss01' on,'tnum' on",
  overflowX: 'hidden',
  position: 'relative',
  zIndex: 0,
  '--accent': accentColor,
}

export default function App() {
  useScrollStory()

  return (
    <div data-screen-label="KeshTrading" style={rootStyle}>
      <CapitalFlowMap />
      <MarketGrid />
      <Nav />
      <Hero />
      <Solution />
      <Features />
      <Showcase />
      <Stats />
      <Testimonials />
      <Cta />
      <Footer />
    </div>
  )
}
