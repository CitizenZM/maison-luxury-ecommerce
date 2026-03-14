export default function TrustStrip() {
  const items = [
    { icon: "🛡", title: "Free Gift", sub: "On qualifying orders over $199" },
    { icon: "🚚", title: "Free Shipping", sub: "On orders over $99" },
    { icon: "🔒", title: "Secure Checkout", sub: "Protected payment guaranteed" },
    { icon: "✦", title: "Premium Materials", sub: "Thoughtfully made to last" },
  ];
  return (
    <div style={{ background: "var(--charcoal)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)" }} className="trust-grid">
        {items.map((item, i) => (
          <div key={i} style={{ padding: "26px 28px", borderRight: i < 3 ? "1px solid var(--border)" : "none", display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 22, flexShrink: 0 }}>{item.icon}</span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 400, color: "var(--warm-white)", marginBottom: 3 }}>{item.title}</div>
              <div style={{ fontSize: 12, color: "var(--mid-gray)" }}>{item.sub}</div>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        @media (max-width: 768px) {
          .trust-grid { grid-template-columns: 1fr 1fr !important; }
          .trust-grid > div { border-right: none !important; border-bottom: 1px solid var(--border); }
          .trust-grid > div:last-child { border-bottom: none !important; }
        }
      `}</style>
    </div>
  );
}
