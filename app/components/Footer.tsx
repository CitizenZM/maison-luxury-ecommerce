import Link from "next/link";

const shopLinks = ["Best Sellers", "New Arrivals", "Gift Sets", "Signature Collection", "Limited Edition", "Sale", "Gift Cards"];
const companyLinks = ["About Us", "Our Philosophy", "Craftsmanship", "Showrooms", "Blog", "Partnerships"];
const supportLinks = ["FAQ", "Shipping Info", "Returns", "Product Care", "Contact Us", "Track My Order"];

export default function Footer() {
  return (
    <footer style={{ background: "var(--black)", borderTop: "1px solid var(--border)", paddingTop: 64, paddingBottom: 32 }}>
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 48px" }}>
        <div className="footer-grid" style={{ display: "grid", gap: 48, paddingBottom: 48, borderBottom: "1px solid var(--border)", marginBottom: 32 }}>
          <div>
            <Link href="/" className="footer-logo">
              MAIS<span style={{ color: "var(--gold)" }}>ON</span>
            </Link>
            <p style={{ fontSize: 13, color: "var(--mid-gray)", lineHeight: 1.8, marginBottom: 24 }}>
              Premium lifestyle essentials designed with craftsmanship, refined materials, and a considered point of view.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {["in", "ig", "tt", "yt"].map(s => (
                <a key={s} href="#" className="social-btn">{s}</a>
              ))}
            </div>
          </div>
          {[
            { title: "Shop", links: shopLinks },
            { title: "Company", links: companyLinks },
            { title: "Support", links: supportLinks },
          ].map(col => (
            <div key={col.title}>
              <h5 style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--warm-white)", marginBottom: 20, fontWeight: 400 }}>{col.title}</h5>
              {col.links.map(l => (
                <a key={l} href="#" className="footer-link">{l}</a>
              ))}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <p style={{ fontSize: 12, color: "var(--mid-gray)" }}>© 2025 Maison. All rights reserved.</p>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy Policy", "Terms of Service", "Accessibility"].map(l => (
              <a key={l} href="#" style={{ fontSize: 12, color: "var(--mid-gray)", textDecoration: "none" }}>{l}</a>
            ))}
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {["Visa", "MC", "AMEX", "Shop Pay", "Apple Pay"].map(p => (
              <span key={p} style={{ background: "var(--charcoal)", border: "1px solid var(--border)", padding: "4px 8px", fontSize: 10, color: "var(--mid-gray)", textTransform: "uppercase", letterSpacing: "0.05em" }}>{p}</span>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        .footer-grid { grid-template-columns: 1.5fr 1fr 1fr 1fr; }
        .footer-logo { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 400; letter-spacing: 0.22em; text-transform: uppercase; color: var(--warm-white); text-decoration: none; display: block; margin-bottom: 20px; }
        .footer-link { display: block; font-size: 13px; color: var(--mid-gray); text-decoration: none; padding: 5px 0; letter-spacing: 0.02em; transition: color 0.2s; }
        .footer-link:hover { color: var(--warm-white); }
        .social-btn { width: 34px; height: 34px; border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; color: var(--mid-gray); text-decoration: none; font-size: 11px; letter-spacing: 0.05em; text-transform: uppercase; transition: border-color 0.2s, color 0.2s; }
        .social-btn:hover { border-color: var(--gold); color: var(--gold); }
        @media (max-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 480px) { .footer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  );
}
