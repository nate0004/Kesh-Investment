import { accentColor, echoes } from '../data'

export default function Cta() {
  return (
    <section id="sc-cta" style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <div className="cta-stage" style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* echo fragments converge to center */}
        <div className="cta-echoes" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          {echoes.map((e, i) => (
            <div
              key={i}
              className="echo"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                background: '#191919',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 99,
                padding: '7px 14px',
                color: '#cccccc',
                fontSize: 12,
                whiteSpace: 'nowrap',
                boxShadow: 'rgba(0,0,0,0.6) 0px 0px 24px 0px',
              }}
            >
              {e}
            </div>
          ))}
        </div>

        {/* final reveal */}
        <div className="cta-final" style={{ position: 'relative', zIndex: 5, textAlign: 'center', maxWidth: 760, padding: '0 24px' }}>
          <div
            style={{
              color: accentColor,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              marginBottom: 18,
            }}
          >
            Tradez avec méthode · Trade with method
          </div>
          <h2 style={{ fontSize: 54, fontWeight: 700, letterSpacing: '-0.08em', lineHeight: 1.02, margin: 0, color: '#ffffff' }}>
            Prêt à structurer votre trading ?
          </h2>
          <p style={{ color: '#cccccc', fontSize: 17, lineHeight: 1.55, maxWidth: 540, margin: '20px auto 0' }}>
            Découvrez la suite KeshTrading : calculez votre risque, automatisez votre stratégie et suivez vos
            performances — sur vos propres trades.
          </p>
          <button
            className="glow-cta"
            style={{
              background: '#0b0b0b',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: 99,
              padding: '14px 30px',
              color: '#ffffff',
              fontFamily: 'inherit',
              fontSize: 16,
              fontWeight: 500,
              cursor: 'pointer',
              marginTop: 30,
            }}
          >
            Découvrir la suite
          </button>
          <div style={{ marginTop: 42, paddingTop: 26, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ color: '#868f97', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 10 }}>
              Contactez-nous · Get in touch
            </div>
            <div style={{ fontSize: 18, fontWeight: 600, color: '#fff' }}>Asalis Consulting</div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                marginTop: 8,
                color: '#868f97',
                fontSize: 14,
                flexWrap: 'wrap',
              }}
            >
              <span>[ email ]</span>
              <span style={{ color: '#525252' }}>·</span>
              <span>[ téléphone ]</span>
              <span style={{ color: '#525252' }}>·</span>
              <span>[ site web ]</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
