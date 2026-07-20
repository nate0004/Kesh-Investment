import { accentColor } from '../data'
import { scrollToId } from '../useScrollStory'

const cardShell: React.CSSProperties = {
  background: 'var(--surface-2)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 14,
  boxShadow: 'rgba(0,0,0,0.8) 0px 0px 44px 0px',
}

export default function Hero() {
  return (
    <section
      id="sc-hero"
      data-screen-label="Hero"
      style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}
    >
      <div
        className="hero-stage"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 1200,
          height: '100%',
          margin: '0 auto',
          perspective: 1200,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* depth backdrop */}
        <div
          className="hero-bg-glow"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 620,
            height: 620,
            transform: 'translate(-50%,-50%)',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 50% 50%, rgba(78,190,150,0.20), rgba(78,190,150,0) 60%)',
            filter: 'blur(10px)',
            pointerEvents: 'none',
          }}
        />
        <div
          className="hero-grid"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.05) 1px,transparent 1px)',
            backgroundSize: '54px 54px',
            maskImage: 'radial-gradient(circle at 50% 45%, #000 0%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(circle at 50% 45%, #000 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        {/* floating product fragments (wrapper = scrubbed, inner = idle bob) */}
        <div
          className="hero-float hero-floatA"
          style={{ position: 'absolute', top: '20%', left: '9%', transformStyle: 'preserve-3d' }}
        >
          <div className="fl-idle" style={{ ...cardShell, padding: '14px 16px', width: 184 }}>
            <div style={{ color: 'var(--text-muted)', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              BTC / USD
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
              <span style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.05em' }}>42 850</span>
              <span style={{ color: accentColor, fontSize: 13, fontWeight: 600 }}>+2,4 %</span>
            </div>
          </div>
        </div>

        <div
          className="hero-float hero-floatB"
          style={{ position: 'absolute', top: '16%', right: '8%', transformStyle: 'preserve-3d' }}
        >
          <div className="fl-idle" style={{ ...cardShell, padding: '14px 16px', width: 208 }}>
            <div
              style={{
                color: 'var(--text-muted)',
                fontSize: 10,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: 8,
              }}
            >
              Courbe de capital
            </div>
            <svg viewBox="0 0 180 48" preserveAspectRatio="none" style={{ width: '100%', height: 46, display: 'block' }}>
              <path
                d="M0 42 L24 36 L48 38 L72 28 L96 30 L120 18 L144 20 L180 6"
                fill="none"
                stroke={accentColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div
          className="hero-float hero-floatC"
          style={{ position: 'absolute', bottom: '18%', left: '13%', transformStyle: 'preserve-3d' }}
        >
          <div
            className="fl-idle"
            style={{
              background: 'var(--surface)',
              border: '1px solid rgba(78,190,150,0.3)',
              borderRadius: 99,
              boxShadow: 'rgba(78,190,150,0.12) 0px 0px 20px 0px',
              padding: '10px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: accentColor }} />
            <span style={{ fontSize: 13, fontWeight: 600 }}>Risque 1 % · R:R 2,4</span>
          </div>
        </div>

        <div
          className="hero-float hero-floatD"
          style={{ position: 'absolute', bottom: '15%', right: '11%', transformStyle: 'preserve-3d' }}
        >
          <div className="fl-idle" style={{ ...cardShell, padding: '12px 14px', width: 196 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  border: `1px solid ${accentColor}`,
                  color: accentColor,
                  borderRadius: 99,
                  fontSize: 10,
                  fontWeight: 500,
                  padding: '2px 9px',
                }}
              >
                ORB
              </span>
              <span style={{ color: 'var(--text-muted)', fontSize: 10 }}>exécuté · 09:34</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 500, marginTop: 8, lineHeight: 1.35 }}>
              Cassure détectée, position ouverte automatiquement.
            </div>
          </div>
        </div>

        {/* hero copy (front layer) */}
        <div
          className="hero-copy"
          style={{ position: 'relative', zIndex: 5, textAlign: 'center', padding: '0 24px', transformStyle: 'preserve-3d' }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'var(--surface-2)',
              border: '1px solid rgba(255,255,255,0.10)',
              borderRadius: 99,
              padding: '6px 14px',
              color: 'var(--slate-300)',
              fontSize: 12.5,
              marginBottom: 26,
              letterSpacing: '0.02em',
            }}
          >
            <span style={{ color: accentColor }}>◆</span> Powered by Asalis Consulting · Pôle Finance
          </span>
          <h1
            style={{
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: '-0.08em',
              lineHeight: 0.98,
              margin: '0 auto',
              maxWidth: 840,
              color: 'var(--text)',
            }}
          >
            Tradez avec <span style={{ color: accentColor }}>discipline</span>,<br />
            pas avec{' '}
            <span style={{ color: 'var(--text-muted)', textDecoration: 'line-through', textDecorationColor: 'rgba(255,255,255,0.3)' }}>
              émotion
            </span>
            .
          </h1>
          <p style={{ color: 'var(--slate-300)', fontSize: 18, lineHeight: 1.5, maxWidth: 540, margin: '24px auto 0' }}>
            La suite d'outils qui transforme le trading impulsif en processus discipliné — taille de position,
            exécution automatisée et journal de performance.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginTop: 32 }}>
            <button
              className="glow-hero"
              onClick={() => scrollToId('sc-showcase')}
              style={{
                background: 'var(--bg)',
                border: '1px solid rgba(255,255,255,0.14)',
                borderRadius: 99,
                padding: '12px 24px',
                color: 'var(--text)',
                fontFamily: 'inherit',
                fontSize: 15,
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Découvrir la suite
            </button>
            <span
              className="link-accent"
              onClick={() => scrollToId('sc-solution')}
              style={{ color: 'var(--text)', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}
            >
              Comment ça marche →
            </span>
          </div>
        </div>
      </div>
      <div
        className="hero-cue"
        style={{
          position: 'absolute',
          bottom: 26,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          color: 'var(--text-muted)',
          fontSize: 11,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
        }}
      >
        Défilez
        <span style={{ width: 1, height: 26, background: 'linear-gradient(var(--text-muted),transparent)' }} />
      </div>
    </section>
  )
}
