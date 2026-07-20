import { accentColor, bars, eqArea, eqLine } from '../data'

const panelShell: React.CSSProperties = {
  flex: 'none',
  background: 'var(--surface-2)',
  border: '1px solid rgba(255,255,255,0.06)',
  borderRadius: 18,
  boxShadow: 'rgba(0,0,0,0.8) 0px 0px 44px 0px',
  padding: 24,
  display: 'flex',
  flexDirection: 'column',
}

const inputPill: React.CSSProperties = {
  background: 'var(--bg)',
  border: '1px solid rgba(255,255,255,0.10)',
  borderRadius: 10,
  padding: '8px 14px',
  fontSize: 15,
  fontWeight: 600,
  color: 'var(--text)',
}

const calcRow: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
}

const analyticsCell: React.CSSProperties = {
  background: 'var(--surface)',
  border: '1px solid rgba(255,255,255,0.05)',
  borderRadius: 12,
  padding: 14,
}

export default function Showcase() {
  return (
    <section id="sc-showcase" style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <div
        className="show-pin"
        style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            width: '100%',
            padding: '0 24px 26px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div>
            <div
              style={{
                color: accentColor,
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                marginBottom: 12,
              }}
            >
              Les surfaces · The product
            </div>
            <h2 style={{ fontSize: 38, fontWeight: 700, letterSpacing: '-0.07em', lineHeight: 1.06, margin: 0, color: 'var(--text)' }}>
              Conçu pour qu'on y vive.
            </h2>
          </div>
          <span
            className="show-progress"
            style={{ color: 'var(--text-muted)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}
          >
            Glissez horizontalement →
          </span>
        </div>

        <div
          className="show-track kt-rail"
          style={{ display: 'flex', gap: 24, padding: '0 24px', alignItems: 'stretch', willChange: 'transform', width: 'max-content' }}
        >
          {/* panel: dashboard */}
          <div className="show-panel" style={{ ...panelShell, width: '62vw', maxWidth: 760 }}>
            <div style={{ color: 'var(--text-muted)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
              01 · Tableau de bord
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 44, fontWeight: 700, letterSpacing: '-0.08em', color: 'var(--brand)' }}>+18,4 %</span>
              <span style={{ color: 'var(--text-muted)', fontSize: 15 }}>sur 142 trades journalisés</span>
            </div>
            <div
              style={{
                flex: 1,
                background: 'var(--surface)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: 12,
                padding: '16px 8px 4px',
                marginTop: 16,
                display: 'flex',
              }}
            >
              <svg viewBox="0 0 900 220" preserveAspectRatio="none" style={{ width: '100%', height: '100%', display: 'block', minHeight: 160 }}>
                <defs>
                  <linearGradient id="shFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.30" />
                    <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={eqArea} fill="url(#shFill)" />
                <path d={eqLine} fill="none" stroke="var(--brand)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* panel: calculator */}
          <div className="show-panel" style={{ ...panelShell, width: '46vw', maxWidth: 520, justifyContent: 'center' }}>
            <div style={{ color: accentColor, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>
              02 · PNL Calculator
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={calcRow}>
                <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>Capital</span>
                <span style={inputPill}>10 000 $</span>
              </div>
              <div style={calcRow}>
                <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>Risque</span>
                <span style={inputPill}>1 %</span>
              </div>
              <div style={calcRow}>
                <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>Stop-loss</span>
                <span style={inputPill}>42 100</span>
              </div>
            </div>
            <div
              style={{
                background: 'var(--surface)',
                border: '1px solid rgba(78,190,150,0.3)',
                borderRadius: 12,
                padding: '16px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: 'rgba(78,190,150,0.12) 0px 0px 20px 0px',
                marginTop: 18,
              }}
            >
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Taille de position
                </div>
                <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.06em', marginTop: 4, color: 'var(--text)' }}>1 333 $</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em' }}>R:R</div>
                <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.06em', color: 'var(--brand)', marginTop: 4 }}>2.4</div>
              </div>
            </div>
          </div>

          {/* panel: ORB */}
          <div className="show-panel" style={{ ...panelShell, width: '52vw', maxWidth: 620, justifyContent: 'center' }}>
            <div style={{ color: accentColor, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>
              03 · ORB Trading Bot
            </div>
            <div style={{ background: 'var(--surface)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 12, padding: 16 }}>
              <svg viewBox="0 0 360 170" style={{ width: '100%', height: 230, display: 'block' }}>
                <rect x="0" y="86" width="206" height="34" fill="rgba(78,190,150,0.08)" stroke="rgba(78,190,150,0.40)" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="206" y1="86" x2="360" y2="86" stroke="rgba(255,255,255,0.20)" strokeWidth="1" strokeDasharray="3 4" />
                <path
                  d="M0 110 L20 100 L40 114 L60 98 L80 109 L100 101 L120 112 L140 99 L160 108 L180 102 L206 104 L224 90 L244 74 L264 66 L286 52 L308 42 L330 30 L350 22"
                  fill="none"
                  stroke="var(--brand)"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <circle cx="206" cy="104" r="3.5" fill="var(--bg)" stroke="var(--brand)" strokeWidth="2" />
                <g transform="translate(214,70)">
                  <path d="M0 8 L7 0 L14 8 Z" fill="var(--brand)" />
                  <text x="22" y="9" fill="var(--brand)" fontFamily="ui-monospace,Menlo,monospace" fontSize="12" fontWeight="700">
                    BUY
                  </text>
                </g>
              </svg>
            </div>
            <p style={{ color: 'var(--slate-300)', fontSize: 14, lineHeight: 1.55, margin: '16px 0 0' }}>
              Le bot détecte la cassure du range d'ouverture et exécute selon des règles strictes — stop-loss et
              take-profit inclus, 24/7.
            </p>
          </div>

          {/* panel: analytics */}
          <div className="show-panel" style={{ ...panelShell, width: '50vw', maxWidth: 560, justifyContent: 'center' }}>
            <div style={{ color: accentColor, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>
              04 · Trading Analytics
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
              <div style={analyticsCell}>
                <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.05em', color: 'var(--text)' }}>58 %</div>
                <div style={{ color: 'var(--text-muted)', fontSize: 11, marginTop: 3 }}>Win rate</div>
              </div>
              <div style={analyticsCell}>
                <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.05em', color: 'var(--text)' }}>1.9</div>
                <div style={{ color: 'var(--text-muted)', fontSize: 11, marginTop: 3 }}>R:R moyen</div>
              </div>
              <div style={analyticsCell}>
                <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.05em', color: 'var(--text)' }}>142</div>
                <div style={{ color: 'var(--text-muted)', fontSize: 11, marginTop: 3 }}>Trades</div>
              </div>
            </div>
            <div style={{ background: 'var(--surface)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 12, padding: '16px 14px', marginTop: 12 }}>
              <div style={{ color: 'var(--text-muted)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>
                P&amp;L mensuel
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 80 }}>
                {bars.map((b, i) => (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%' }}>
                    <div style={{ width: '100%', borderRadius: '3px 3px 0 0', height: b.h, background: b.color }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
