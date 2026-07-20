import { accentColor } from '../data'

const chip: React.CSSProperties = {
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.10)',
  color: 'var(--slate-300)',
  borderRadius: 99,
  padding: '8px 16px',
  fontSize: 13,
}

export default function Solution() {
  return (
    <section
      id="sc-solution"
      style={{ position: 'relative', maxWidth: 900, margin: '0 auto', padding: '120px 24px', textAlign: 'center' }}
    >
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
        La méthode · The method
      </div>
      <h2
        className="rv"
        style={{ fontSize: 46, fontWeight: 700, letterSpacing: '-0.07em', lineHeight: 1.06, margin: 0, color: 'var(--text)' }}
      >
        La plupart des traders perdent par <span style={{ color: accentColor }}>manque de méthode</span>.
      </h2>
      <p
        className="rv"
        style={{ color: 'var(--text-muted)', fontSize: 17, lineHeight: 1.55, maxWidth: 560, margin: '20px auto 0' }}
      >
        KeshTrading réunit trois modules en un seul processus discipliné : calculer le risque, exécuter sans émotion,
        analyser pour progresser.
      </p>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          marginTop: 36,
          flexWrap: 'wrap',
        }}
      >
        <span className="rv-chip" style={chip}>
          Discipline
        </span>
        <span className="rv-chip" style={chip}>
          Gestion du risque
        </span>
        <span className="rv-chip" style={chip}>
          Automatisation
        </span>
      </div>
    </section>
  )
}
