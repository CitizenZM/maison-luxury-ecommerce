import PromoBar from "../components/PromoBar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <PromoBar />
      <Header />
      <div style={{ paddingTop: 106, background: "var(--black)" }}>
        {/* Hero */}
        <div style={{ position: "relative", height: "60vh", overflow: "hidden", display: "flex", alignItems: "flex-end" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=85)", backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.4)" }} />
          <div style={{ position: "relative", zIndex: 2, padding: "0 80px 80px", maxWidth: 900 }}>
            <p className="section-label">Our Story</p>
            <h1 className="font-serif" style={{ fontSize: "clamp(44px,6vw,80px)", fontWeight: 300, lineHeight: 1.05 }}>
              About <em style={{ color: "var(--gold)" }}>the Brand</em>
            </h1>
          </div>
        </div>

        {/* Intro */}
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "100px 80px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 100, alignItems: "center" }} className="ab-grid">
            <div>
              <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(22px,2.5vw,32px)", fontWeight: 300, lineHeight: 1.6, color: "var(--warm-white)", marginBottom: 32, fontStyle: "italic" }}>
                &ldquo;We believe premium products should do more than perform. They should express taste, intention, and a point of view.&rdquo;
              </p>
              <p style={{ fontSize: 15, lineHeight: 1.9, color: "var(--light-gray)", marginBottom: 18 }}>
                Our brand is built on three principles: design, craftsmanship, and material integrity. From concept to final detail, every collection is created to deliver a more elevated everyday experience.
              </p>
              <p style={{ fontSize: 15, lineHeight: 1.9, color: "var(--light-gray)" }}>
                We work with artisans who share our commitment to quality, sourcing materials that are responsibly produced and built to last. This is not fashion — it is intention made tangible.
              </p>
            </div>
            <div style={{ position: "relative", height: 500, overflow: "hidden" }}>
              <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900&q=85" alt="Brand story" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div style={{ background: "var(--charcoal)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "80px 80px" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto" }}>
            <p className="section-label">What We Stand For</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 48, marginTop: 48 }} className="pillars-grid">
              {[
                { n: "01", t: "Our Philosophy", d: "We design with intention. Every product begins with a question: what would make this truly excellent? The answer shapes everything — from material choice to the weight of a clasp." },
                { n: "02", t: "Craftsmanship", d: "We partner with makers who have practiced their craft for decades. Our production runs are deliberate, small, and controlled for quality. We never rush a release." },
                { n: "03", t: "Design Language", d: "Restrained. Refined. Timeless. We reject trend cycles in favor of pieces that feel relevant five years from now. Dark tones, considered proportions, clean architecture." },
                { n: "04", t: "Materials", d: "From full-grain leathers to superfine merino and recycled cashmere blends — every material is chosen for feel, longevity, and traceability." },
                { n: "05", t: "Global Community", d: "Our customers are collectors, travelers, and professionals who value what they own. We serve them through great product, thoughtful packaging, and real support." },
                { n: "06", t: "Responsibility", d: "We measure our impact. Packaging is recyclable. Suppliers are audited. We offset shipping emissions and give 1% of revenue to environmental restoration projects." },
              ].map(p => (
                <div key={p.n} style={{ borderTop: "1px solid var(--border)", paddingTop: 32 }}>
                  <div className="font-serif" style={{ fontSize: 44, color: "var(--gold)", fontWeight: 300, opacity: 0.4, lineHeight: 1, marginBottom: 12 }}>{p.n}</div>
                  <h3 className="font-serif" style={{ fontSize: 24, fontWeight: 400, color: "var(--warm-white)", marginBottom: 16 }}>{p.t}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.8, color: "var(--light-gray)" }}>{p.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div style={{ padding: "80px", textAlign: "center" }}>
          <h2 className="font-serif" style={{ fontSize: "clamp(28px,3vw,42px)", fontWeight: 300, marginBottom: 24 }}>Ready to Experience It?</h2>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/shop" className="btn-gold"><span>Shop the Collection</span></Link>
            <Link href="/showrooms" className="btn-outline">Find a Showroom</Link>
          </div>
        </div>
      </div>
      <Footer />
      <style>{`@media(max-width:900px){.ab-grid,.pillars-grid{grid-template-columns:1fr!important}}`}</style>
    </>
  );
}
