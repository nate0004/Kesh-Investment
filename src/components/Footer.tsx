export default function Footer() {
  return (
    <div
      style={{
        position: 'relative',
        maxWidth: 1200,
        margin: '0 auto',
        padding: '32px 24px 64px',
        borderTop: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 6,
              background: 'linear-gradient(135deg,var(--brand) 0%,var(--brand-strong) 120%)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.25)',
            }}
          />
          <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.04em', color: 'var(--text)' }}>KeshTrading</span>
          <span style={{ color: 'var(--text-muted)', fontSize: 13, marginLeft: 6 }}>Powered by Asalis Consulting · Pôle Finance</span>
        </div>
        <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>© 2026 Asalis Consulting</span>
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: 12, lineHeight: 1.55, margin: '18px 0 0', maxWidth: 820 }}>
        Le trading comporte un risque de perte en capital. Les performances passées ne préjugent pas des performances
        futures. KeshTrading fournit des outils, non des conseils en investissement.
      </p>
    </div>
  )
}
