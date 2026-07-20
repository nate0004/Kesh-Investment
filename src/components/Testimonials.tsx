import { accentColor, testimonials } from '../data'

export default function Testimonials() {
  return (
    <section id="sc-testimonials" style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <div
        className="board-stage"
        style={{
          position: 'relative',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'radial-gradient(120% 80% at 50% 0%, rgba(25,25,25,0.6), transparent 70%)',
        }}
      >
        <div style={{ position: 'absolute', top: 64, left: '50%', transform: 'translateX(-50%)', textAlign: 'center', width: '100%', padding: '0 24px' }}>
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
            Ils tradent avec méthode · Testimonials
          </div>
          <h2 style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.07em', lineHeight: 1.05, margin: 0, color: 'var(--text)' }}>
            Épinglé au tableau.
          </h2>
        </div>
        <div className="board-area" style={{ position: 'relative', width: '100%', maxWidth: 1100, height: '62vh', marginTop: 60 }}>
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="tcard"
              data-rot={t.rotNum}
              style={{
                position: 'absolute',
                top: t.top,
                left: t.left,
                width: 300,
                background: 'var(--surface-2)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 16,
                boxShadow: 'rgba(0,0,0,0.8) 0px 0px 44px 0px',
                padding: 22,
                transform: `rotate(${t.rot})`,
                willChange: 'transform',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: -7,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  background: 'var(--brand)',
                  boxShadow: '0 0 12px rgba(78,190,150,0.6)',
                }}
              />
              <p style={{ fontSize: 15, lineHeight: 1.5, color: 'var(--text)', margin: '6px 0 0' }}>{t.quote}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginTop: 18 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: 'var(--surface-3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--slate-300)',
                    fontSize: 13,
                    fontWeight: 600,
                    flex: 'none',
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 28,
            left: '50%',
            transform: 'translateX(-50%)',
            color: 'var(--text-muted)',
            fontSize: 11,
            lineHeight: 1.5,
            textAlign: 'center',
            maxWidth: 520,
            padding: '0 24px',
          }}
        >
          Témoignages illustratifs à des fins de démonstration.
        </div>
      </div>
    </section>
  )
}
