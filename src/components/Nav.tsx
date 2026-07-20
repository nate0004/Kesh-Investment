import { accentColor } from '../data'
import { scrollToId } from '../useScrollStory'

const navLink: React.CSSProperties = {
  fontSize: 14,
  fontWeight: 500,
  cursor: 'pointer',
}

export default function Nav() {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 60,
        background: 'rgba(11,11,11,0.55)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: 1200,
          margin: '0 auto',
          padding: '13px 24px',
          gap: 24,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 'none' }}>
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 7,
              background: 'linear-gradient(135deg,var(--brand) 0%,var(--brand-strong) 120%)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.25)',
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.04em', color: 'var(--text)' }}>
              KeshTrading
            </span>
            <span style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.04em', marginTop: 3 }}>
              Powered by Asalis Consulting
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
          <span className="nav-link" style={navLink} onClick={() => scrollToId('sc-solution')}>
            Solution
          </span>
          <span className="nav-link" style={navLink} onClick={() => scrollToId('sc-showcase')}>
            Modules
          </span>
          <span className="nav-link" style={navLink} onClick={() => scrollToId('sc-stats')}>
            Performance
          </span>
          <span className="nav-link" style={navLink} onClick={() => scrollToId('sc-cta')}>
            Contact
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 11, flex: 'none' }}>
          <span
            style={{
              background: 'var(--surface-2)',
              border: '1px solid rgba(255,255,255,0.10)',
              borderRadius: 99,
              padding: '7px 13px',
              color: 'var(--slate-300)',
              fontSize: 12.5,
              display: 'flex',
              alignItems: 'center',
              gap: 7,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: accentColor,
                animation: 'feyPulse 2.4s ease-in-out infinite',
              }}
            />
            Pôle Finance
          </span>
          <button
            className="glow-nav"
            onClick={() => scrollToId('sc-cta')}
            style={{
              background: 'var(--bg)',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: 99,
              padding: '8px 17px',
              color: 'var(--text)',
              fontFamily: 'inherit',
              fontSize: 14,
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            Découvrir la suite
          </button>
        </div>
      </div>
    </div>
  )
}
