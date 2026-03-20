export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans', sans-serif",
      background: '#FAFAF7', textAlign: 'center', padding: 24,
    }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
      <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 8, color: '#1C1C1A' }}>
        Proposal not found
      </h1>
      <p style={{ fontSize: 14, color: '#5A5A56', marginBottom: 24, maxWidth: 340 }}>
        This proposal link may have expired or the ID is incorrect.
      </p>
      <a href="/" style={{
        padding: '10px 20px', background: '#E05C30', color: 'white',
        borderRadius: 8, fontSize: 14, fontWeight: 500, textDecoration: 'none',
      }}>
        Generate a new proposal →
      </a>
    </div>
  )
}
