export default function AuthCallback({
  searchParams,
}: {
  searchParams: { code?: string; hmac?: string; state?: string; shop?: string }
}) {
  return (
    <div style={{
      background: '#0A0A0A', minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      fontFamily: 'monospace', color: '#F8F6F2', padding: 40
    }}>
      <div style={{ maxWidth: 800, width: '100%' }}>
        <h1 style={{ fontFamily: 'serif', fontSize: 32, color: '#C8A26A', marginBottom: 32 }}>
          ✅ Authorization Code Captured
        </h1>
        {searchParams.code ? (
          <div>
            <p style={{ color: '#888580', marginBottom: 16, fontSize: 14 }}>
              Copy this code and paste it to Claude:
            </p>
            <div style={{
              background: '#171717', border: '2px solid #C8A26A',
              padding: 28, fontSize: 20, wordBreak: 'break-all',
              color: '#C8A26A', marginBottom: 24, letterSpacing: '0.05em'
            }}>
              {searchParams.code}
            </div>
            <p style={{ color: '#888580', fontSize: 13 }}>
              Full callback URL params:
            </p>
            <pre style={{ color: '#555', fontSize: 12, marginTop: 8, background: '#111', padding: 16 }}>
              {JSON.stringify(searchParams, null, 2)}
            </pre>
          </div>
        ) : (
          <p style={{ color: '#e74c3c' }}>No authorization code received. Try again.</p>
        )}
      </div>
    </div>
  )
}
