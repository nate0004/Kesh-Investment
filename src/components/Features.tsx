import { accentColor, modules } from '../data'

export default function Features() {
  return (
    <section id="sc-features" style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <div
        className="deck-stage"
        style={{
          position: 'relative',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 24px',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 42 }}>
          <div
            style={{
              color: accentColor,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              marginBottom: 14,
            }}
          >
            Les modules · The modules
          </div>
          <h2 style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.07em', lineHeight: 1.06, margin: 0, color: 'var(--text)' }}>
            Trois modules. Un seul jeu.
          </h2>
        </div>
        <div
          className="deck-row"
          style={{
            position: 'relative',
            display: 'flex',
            gap: 24,
            alignItems: 'stretch',
            justifyContent: 'center',
            width: '100%',
            maxWidth: 1080,
          }}
        >
          {modules.map((m) => (
            <div
              key={m.title}
              className="deck-card"
              style={{
                flex: '1 1 0',
                minWidth: 0,
                background: 'var(--surface-2)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 16,
                boxShadow: 'rgba(0,0,0,0.8) 0px 0px 44px 0px',
                padding: 24,
                willChange: 'transform',
              }}
            >
              <div
                style={{
                  color: accentColor,
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  marginBottom: 12,
                }}
              >
                {m.tag}
              </div>
              <h3 style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.05em', margin: 0, color: 'var(--text)' }}>
                {m.title}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: 13, margin: '6px 0 0', letterSpacing: '0.02em', fontWeight: 500 }}>
                {m.sub}
              </p>
              <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', margin: '18px 0' }} />
              <p style={{ color: 'var(--slate-300)', fontSize: 14, lineHeight: 1.55, margin: '0 0 16px' }}>{m.body}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {m.points.map((pt) => (
                  <div key={pt} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--brand)', flex: 'none' }} />
                    <span style={{ fontSize: 13.5, color: 'var(--text)' }}>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div
          className="deck-hint"
          style={{ marginTop: 34, color: 'var(--text-muted)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase' }}
        >
          Un processus, trois temps
        </div>
      </div>
    </section>
  )
}
