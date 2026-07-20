import { accentColor, stats } from '../data'

export default function Stats() {
  return (
    <section
      id="sc-stats"
      style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}
    >
      <div
        className="stat-ghost"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%,-50%)',
          fontSize: '46vw',
          fontWeight: 700,
          letterSpacing: '-0.08em',
          color: 'rgba(255,255,255,0.03)',
          lineHeight: 1,
          pointerEvents: 'none',
          whiteSpace: 'nowrap',
        }}
      >
        58%
      </div>
      <div
        className="stat-grid-bg"
        style={{
          position: 'absolute',
          inset: '-10%',
          backgroundImage:
            'linear-gradient(rgba(78,190,150,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(78,190,150,0.05) 1px,transparent 1px)',
          backgroundSize: '80px 80px',
          pointerEvents: 'none',
        }}
      />
      <div
        className="stat-blob"
        style={{
          position: 'absolute',
          top: '30%',
          right: '8%',
          width: 420,
          height: 420,
          borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(78,190,150,0.16),transparent 60%)',
          filter: 'blur(20px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', maxWidth: 1100, margin: '0 auto', padding: '0 24px', width: '100%' }}>
        <div
          className="rv"
          style={{
            color: accentColor,
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            marginBottom: 18,
          }}
        >
          Performance · By the numbers
        </div>
        <h2
          className="rv"
          style={{ fontSize: 46, fontWeight: 700, letterSpacing: '-0.07em', lineHeight: 1.05, margin: '0 0 48px', maxWidth: 680, color: 'var(--text)' }}
        >
          Des décisions guidées par la <span style={{ color: accentColor }}>donnée</span>, pas par l'instinct.
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 18 }}>
          {stats.map((s) => (
            <div
              key={s.label}
              className="stat-card"
              style={{
                background: 'var(--surface-2)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 16,
                boxShadow: 'rgba(0,0,0,0.5) 0px 0px 35px 0px',
                padding: 24,
              }}
            >
              <div
                className="stat-num"
                data-to={s.to}
                data-dec={s.dec}
                data-pre={s.pre}
                data-suf={s.suf}
                style={{ fontSize: 52, fontWeight: 700, letterSpacing: '-0.08em', lineHeight: 1, color: s.color }}
              >
                {s.display}
              </div>
              <div style={{ color: 'var(--text)', fontSize: 15, fontWeight: 600, marginTop: 14 }}>{s.label}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: 13, lineHeight: 1.45, marginTop: 4 }}>{s.note}</div>
            </div>
          ))}
        </div>
        <p className="rv" style={{ color: 'var(--text-muted)', fontSize: 12, lineHeight: 1.5, margin: '28px 0 0', maxWidth: 620 }}>
          Chiffres illustratifs. Le trading comporte un risque de perte en capital ; les performances passées ne
          préjugent pas des performances futures.
        </p>
      </div>
    </section>
  )
}
