import Link from "next/link";
import PromoBar from "./components/PromoBar";
import Header from "./components/Header";
import TrustStrip from "./components/TrustStrip";
import Footer from "./components/Footer";

const collections = [
  { label: "Gift Sets", count: 24, img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=700&q=80" },
  { label: "Accessories", count: 38, img: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=700&q=80" },
  { label: "Apparel", count: 52, img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=700&q=80" },
  { label: "Signature Pieces", count: 16, img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=700&q=80" },
  { label: "Travel Essentials", count: 19, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80" },
  { label: "Limited Edition", count: 8, img: "https://images.unsplash.com/photo-1592494804071-75c0b41f35d9?w=700&q=80" },
];

const products = [
  { name: "The Classic Tote", desc: "Full-grain leather, brass hardware", price: "$189", compare: "$240", badge: "Best Seller", stars: 5, reviews: 148, img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80" },
  { name: "Signature Candle Set", desc: "Hand-poured, 60hr burn time", price: "$129", badge: "New", stars: 5, reviews: 92, img: "https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?w=600&q=80" },
  { name: "Atelier Sneaker", desc: "Merino wool upper, leather trim", price: "$265", compare: "$320", stars: 5, reviews: 74, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80" },
  { name: "Gift Box — Ritual Set", desc: "Curated for the discerning recipient", price: "$199", badge: "Gift Ready", stars: 5, reviews: 211, img: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80" },
];

const showrooms = [
  { city: "Paris, France", partner: "Maison Blanc Boutique", desc: "Flagship partner on Rue du Faubourg Saint-Honoré" },
  { city: "Tokyo, Japan", partner: "Shinjuku Design Studio", desc: "Curated lifestyle showroom in Shinjuku district" },
  { city: "New York, USA", partner: "The Collective NYC", desc: "Multi-brand premium retail, SoHo" },
  { city: "London, UK", partner: "Kensington Concept Store", desc: "Lifestyle-led boutique, Notting Hill" },
  { city: "Milan, Italy", partner: "Studio Forma", desc: "Design-forward showroom, Brera district" },
];

const reviews = [
  { text: "The quality of the materials is unlike anything I've owned at this price point. Every detail is considered — the packaging alone makes it feel like a genuine luxury experience.", name: "Sophia M.", date: "3 weeks ago", product: "The Classic Tote", init: "S" },
  { text: "I bought the Ritual Gift Set for my partner and we were both completely impressed. It arrived beautifully packaged — it's become my go-to for meaningful gifts.", name: "James T.", date: "1 month ago", product: "Gift Box — Ritual Set", init: "J" },
  { text: "I visited the Paris showroom before buying online — that experience sealed it. The in-person quality matches the photography, which is rare. Already on my third order.", name: "Aurelie D.", date: "2 weeks ago", product: "Signature Candle Set", init: "A" },
];

const journal = [
  { cat: "Gifting", title: "How to Build a Premium Gift Set That Actually Impresses", img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80" },
  { cat: "Materials", title: "Material Guide: What Separates Good from Genuinely Luxury", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80" },
  { cat: "Brand Stories", title: "Behind the Design of Our Signature Collection", img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80" },
];

export default function Home() {
  return (
    <>
      <PromoBar />
      <Header />

      {/* ── HERO ── */}
      <section style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr", paddingTop: 106 }} className="hero-grid">
        <div style={{ background: "var(--charcoal)", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "80px 64px 80px 80px", position: "relative", overflow: "hidden", minHeight: 600 }} className="hero-left">
          <div style={{ position: "absolute", inset: 0, backgroundImage: "url(https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1000&q=80)", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.3 }} />
          <div style={{ position: "relative", zIndex: 2 }}>
            <p className="section-label anim-1">New Season — Signature Collection</p>
            <h1 className="font-serif anim-2" style={{ fontSize: "clamp(48px,5.5vw,76px)", fontWeight: 300, lineHeight: 1.05, marginBottom: 24 }}>
              Crafted for <em style={{ color: "var(--gold)" }}>Modern<br />Rituals</em>
            </h1>
            <p className="anim-3" style={{ fontSize: 15, lineHeight: 1.9, color: "var(--light-gray)", maxWidth: 400, marginBottom: 44 }}>
              Design-led essentials made with premium materials, refined details, and timeless style.
            </p>
            <div className="anim-4" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <Link href="/shop" className="btn-gold"><span>Shop Best Sellers</span></Link>
              <Link href="/shop" className="btn-outline">Explore Collections</Link>
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateRows: "1fr 1fr" }} className="hero-right">
          <div style={{ overflow: "hidden", position: "relative" }}>
            <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=85" alt="Editorial" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 6s ease" }} />
            <div style={{ position: "absolute", bottom: 24, left: 24, background: "rgba(10,10,10,0.85)", border: "1px solid var(--border)", padding: "10px 16px", backdropFilter: "blur(8px)" }}>
              <p style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--mid-gray)" }}>Now Available</p>
              <strong className="font-serif" style={{ display: "block", fontSize: 17, color: "var(--warm-white)", fontWeight: 400 }}>Midnight Collection</strong>
            </div>
          </div>
          <div style={{ overflow: "hidden", position: "relative" }}>
            <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=900&q=85" alt="Product" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            <div style={{ position: "absolute", bottom: 24, left: 24, background: "rgba(10,10,10,0.85)", border: "1px solid var(--border)", padding: "10px 16px", backdropFilter: "blur(8px)" }}>
              <p style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--mid-gray)" }}>Best Seller</p>
              <strong className="font-serif" style={{ display: "block", fontSize: 17, color: "var(--warm-white)", fontWeight: 400 }}>Atelier Series</strong>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* ── BRAND STORY ── */}
      <section style={{ padding: "100px 0", background: "var(--black)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", fontFamily: "'Cormorant Garamond',serif", fontSize: 220, fontWeight: 300, color: "rgba(200,162,106,0.035)", right: -20, top: "50%", transform: "translateY(-50%)", letterSpacing: "-0.05em", pointerEvents: "none", userSelect: "none", whiteSpace: "nowrap" }}>MAISON</div>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 48px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="story-grid">
            <div>
              <p className="section-label">Our Philosophy</p>
              <h2 className="font-serif" style={{ fontSize: "clamp(36px,3.5vw,52px)", fontWeight: 300, lineHeight: 1.1, marginBottom: 28 }}>
                A New Standard of <em style={{ color: "var(--gold)" }}>Craftsmanship</em>
              </h2>
              <div style={{ width: 48, height: 1, background: "var(--gold)", margin: "0 0 28px" }} />
              <p style={{ fontSize: 15, lineHeight: 1.9, color: "var(--light-gray)", marginBottom: 18 }}>Our collections are shaped by premium materials, careful construction, and a refined point of view.</p>
              <p style={{ fontSize: 15, lineHeight: 1.9, color: "var(--light-gray)", marginBottom: 40 }}>Every piece is designed to feel elevated, intentional, and enduring — created for those who understand that quality is a form of self-expression.</p>
              <Link href="/about" className="btn-gold"><span>Discover Our Story</span></Link>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24, marginTop: 48, borderTop: "1px solid var(--border)", paddingTop: 40 }}>
                {[{ n: "01", t: "Design", d: "Form follows intention. Every detail considered." }, { n: "02", t: "Craft", d: "Built with precision. Made to endure." }, { n: "03", t: "Material", d: "Premium sourcing. Responsible choices." }].map(p => (
                  <div key={p.n}>
                    <div className="font-serif" style={{ fontSize: 40, color: "var(--gold)", fontWeight: 300, opacity: 0.5, lineHeight: 1, marginBottom: 8 }}>{p.n}</div>
                    <h4 style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--warm-white)", marginBottom: 6 }}>{p.t}</h4>
                    <p style={{ fontSize: 12, color: "var(--mid-gray)", lineHeight: 1.6 }}>{p.d}</p>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ position: "relative", height: 580, overflow: "hidden" }}>
              <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=85" alt="Craftsmanship" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(to top, rgba(10,10,10,0.9), transparent)", padding: "40px 32px 32px" }}>
                <p className="font-serif" style={{ fontSize: 20, fontStyle: "italic", color: "var(--warm-white)", fontWeight: 300, lineHeight: 1.5 }}>&ldquo;Every collection is an exercise in restraint and intention.&rdquo;</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COLLECTIONS ── */}
      <section style={{ padding: "100px 0", background: "var(--charcoal)" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 48px" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 48, flexWrap: "wrap", gap: 20 }}>
            <div>
              <p className="section-label">Explore</p>
              <h2 className="font-serif" style={{ fontSize: "clamp(32px,3.5vw,48px)", fontWeight: 300 }}>Shop by <em style={{ color: "var(--gold)" }}>Collection</em></h2>
            </div>
            <Link href="/shop" className="btn-outline">View All</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gridTemplateRows: "380px 280px", gap: 2 }} className="coll-grid">
            {collections.map((c, i) => (
              <Link key={c.label} href="/shop" className="collection-tile" style={{ position: "relative", overflow: "hidden", cursor: "pointer", display: "block", textDecoration: "none", gridRow: i === 0 ? "1 / 3" : undefined }}>
                <img src={c.img} alt={c.label} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.7s ease, filter 0.4s", filter: "brightness(0.65)" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.05) 60%)", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 28 }}>
                  <div className="font-serif" style={{ fontSize: 22, fontWeight: 400, color: "var(--warm-white)", marginBottom: 6 }}>{c.label}</div>
                  <div style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--mid-gray)", marginBottom: 14 }}>{c.count} Products</div>
                  <span className="col-cta" style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", opacity: 0, transform: "translateY(8px)", transition: "opacity 0.3s, transform 0.3s", display: "flex", alignItems: "center", gap: 8 }}>Explore →</span>
                </div>
                <style>{`.collection-tile:hover img{transform:scale(1.07)!important;filter:brightness(0.5)!important}.collection-tile:hover .col-cta{opacity:1!important;transform:translateY(0)!important}`}</style>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section style={{ padding: "100px 0", background: "var(--black)" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 48px" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 56, flexWrap: "wrap", gap: 20 }}>
            <div>
              <p className="section-label">Customer Favorites</p>
              <h2 className="font-serif" style={{ fontSize: "clamp(32px,3.5vw,48px)", fontWeight: 300 }}>Signature <em style={{ color: "var(--gold)" }}>Pieces</em></h2>
            </div>
            <Link href="/shop" className="btn-outline">View All Products</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }} className="prod-grid">
            {products.map((p, i) => (
              <Link key={p.name} href="/shop" className="product-card" style={{ cursor: "pointer", textDecoration: "none", display: "block" }}>
                <div style={{ position: "relative", overflow: "hidden", background: "var(--charcoal)", marginBottom: 20, aspectRatio: "3/4" }}>
                  <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }} />
                  {p.badge && <span style={{ position: "absolute", top: 16, left: 16, background: "var(--gold)", color: "var(--black)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", padding: "5px 10px", fontWeight: 500 }}>{p.badge}</span>}
                  <div className="quick-add" style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(10,10,10,0.92)", borderTop: "1px solid var(--border)", padding: 14, textAlign: "center", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", transform: "translateY(100%)", transition: "transform 0.3s ease" }}>Quick Add to Cart</div>
                </div>
                <div className="font-serif" style={{ fontSize: 19, color: "var(--warm-white)", marginBottom: 6 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "var(--mid-gray)", marginBottom: 10 }}>{p.desc}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 16, color: "var(--warm-white)" }}>{p.price}</span>
                  {p.compare && <span style={{ fontSize: 13, color: "var(--mid-gray)", textDecoration: "line-through" }}>{p.compare}</span>}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 2, marginTop: 8 }}>
                  {"★★★★★".split("").map((s, j) => <span key={j} style={{ color: "var(--gold)", fontSize: 11 }}>★</span>)}
                  <span style={{ fontSize: 11, color: "var(--mid-gray)", marginLeft: 6 }}>({p.reviews})</span>
                </div>
                <style>{`.product-card:hover img{transform:scale(1.06)!important}.product-card:hover .quick-add{transform:translateY(0)!important}`}</style>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SHOWROOMS ── */}
      <section style={{ padding: "100px 0", background: "var(--charcoal)" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 48px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }} className="show-grid">
            <div>
              <p className="section-label">In Person</p>
              <h2 className="font-serif" style={{ fontSize: "clamp(32px,3.5vw,48px)", fontWeight: 300, marginBottom: 20 }}>Global <em style={{ color: "var(--gold)" }}>Showrooms</em></h2>
              <div style={{ width: 48, height: 1, background: "var(--gold)", marginBottom: 24 }} />
              <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--light-gray)", marginBottom: 40 }}>Discover our collections through selected boutiques and retail partners worldwide. Experience the material, the detail, and the craft in person.</p>
              <div>
                {showrooms.map((s, i) => (
                  <div key={i} className="showroom-row" style={{ padding: "22px 0", borderBottom: "1px solid var(--border)", display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 16, cursor: "pointer", transition: "padding-left 0.2s" }}>
                    <div>
                      <div className="font-serif" style={{ fontSize: 21, color: "var(--warm-white)", marginBottom: 4 }}>{s.city}</div>
                      <div style={{ fontSize: 11, color: "var(--gold)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>{s.partner}</div>
                      <div style={{ fontSize: 12, color: "var(--mid-gray)" }}>{s.desc}</div>
                    </div>
                    <span className="s-arrow" style={{ color: "var(--mid-gray)", fontSize: 18, transition: "color 0.2s, transform 0.2s" }}>→</span>
                    <style>{`.showroom-row:hover{padding-left:12px!important}.showroom-row:hover .s-arrow{color:var(--gold)!important;transform:translateX(4px)!important}`}</style>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 40 }}>
                <Link href="/showrooms" className="btn-gold"><span>Find All Locations</span></Link>
              </div>
            </div>
            <div style={{ position: "sticky", top: 100, aspectRatio: "4/5", overflow: "hidden" }}>
              <img src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=900&q=85" alt="Showroom" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 8s ease" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(10,10,10,0.3),transparent)", display: "flex", alignItems: "flex-end", padding: 32 }}>
                <div style={{ background: "rgba(10,10,10,0.88)", border: "1px solid var(--border)", backdropFilter: "blur(12px)", padding: "20px 28px" }}>
                  <strong className="font-serif" style={{ display: "block", fontSize: 40, color: "var(--gold)", lineHeight: 1, fontWeight: 300 }}>24+</strong>
                  <span style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--mid-gray)" }}>Global Showroom Partners</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section style={{ padding: "100px 0", background: "var(--black)" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 48px" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p className="section-label" style={{ justifyContent: "center" }}>Social Proof</p>
            <h2 className="font-serif" style={{ fontSize: "clamp(32px,3.5vw,48px)", fontWeight: 300, marginBottom: 16 }}>Loved by Our <em style={{ color: "var(--gold)" }}>Customers</em></h2>
            <p style={{ fontSize: 15, color: "var(--mid-gray)" }}>Real feedback from customers who value quality, detail, and design.</p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, marginTop: 28 }}>
              <span className="font-serif" style={{ fontSize: 52, color: "var(--warm-white)", fontWeight: 300, lineHeight: 1 }}>4.9</span>
              <div>
                <div style={{ display: "flex", gap: 3 }}>{"★★★★★".split("").map((_, i) => <span key={i} style={{ color: "var(--gold)", fontSize: 18 }}>★</span>)}</div>
                <div style={{ fontSize: 12, color: "var(--mid-gray)", marginTop: 4 }}>Based on 1,847 verified reviews</div>
              </div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }} className="rev-grid">
            {reviews.map((r, i) => (
              <div key={i} style={{ background: "var(--charcoal)", border: "1px solid var(--border)", padding: 36, position: "relative" }}>
                <div style={{ position: "absolute", top: 24, right: 28, fontFamily: "'Cormorant Garamond',serif", fontSize: 80, color: "var(--gold)", opacity: 0.12, lineHeight: 1 }}>&rdquo;</div>
                <div style={{ display: "flex", gap: 2, marginBottom: 20 }}>{"★★★★★".split("").map((_, j) => <span key={j} style={{ color: "var(--gold)", fontSize: 12 }}>★</span>)}</div>
                <p className="font-serif" style={{ fontSize: 15, lineHeight: 1.8, color: "var(--light-gray)", marginBottom: 28, fontStyle: "italic", fontWeight: 300 }}>&ldquo;{r.text}&rdquo;</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12, borderTop: "1px solid var(--border)", paddingTop: 20 }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--black)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Cormorant Garamond',serif", fontSize: 16, color: "var(--gold)" }}>{r.init}</div>
                  <div>
                    <strong style={{ display: "block", fontSize: 13, color: "var(--warm-white)", fontWeight: 400 }}>{r.name}</strong>
                    <span style={{ fontSize: 11, color: "var(--mid-gray)" }}>Verified Buyer · {r.date}</span>
                  </div>
                </div>
                <div style={{ marginTop: 12, fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--bronze)" }}>📦 {r.product}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOURNAL ── */}
      <section style={{ padding: "100px 0", background: "var(--charcoal)" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 48px" }}>
          <p className="section-label">The Journal</p>
          <h2 className="font-serif" style={{ fontSize: "clamp(32px,3.5vw,48px)", fontWeight: 300 }}>Editorial <em style={{ color: "var(--gold)" }}>Stories</em></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 2, marginTop: 48 }} className="jour-grid">
            {journal.map((j, i) => (
              <Link key={i} href="/blog" className="journal-card" style={{ position: "relative", overflow: "hidden", cursor: "pointer", display: "block", textDecoration: "none", aspectRatio: "4/5" }}>
                <img src={j.img} alt={j.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.7s ease, filter 0.4s", filter: "brightness(0.55)" }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: 32, background: "linear-gradient(to top, rgba(10,10,10,0.92) 0%, transparent 100%)" }}>
                  <div style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 12 }}>{j.cat}</div>
                  <div className="font-serif" style={{ fontSize: 22, fontWeight: 400, color: "var(--warm-white)", lineHeight: 1.3, marginBottom: 16 }}>{j.title}</div>
                  <span className="journal-link" style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--light-gray)", display: "flex", alignItems: "center", gap: 8, opacity: 0, transform: "translateY(4px)", transition: "opacity 0.3s, transform 0.3s" }}>Read Article →</span>
                </div>
                <style>{`.journal-card:hover img{transform:scale(1.06)!important;filter:brightness(0.4)!important}.journal-card:hover .journal-link{opacity:1!important;transform:translateY(0)!important}`}</style>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section style={{ padding: "80px 0", background: "var(--charcoal)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 48px" }}>
          <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center" }}>
            <p className="section-label" style={{ justifyContent: "center" }}>Exclusive Access</p>
            <h2 className="font-serif" style={{ fontSize: "clamp(30px,3.5vw,44px)", fontWeight: 300, marginBottom: 16 }}>Join the <em style={{ color: "var(--gold)" }}>Inner Circle</em></h2>
            <p style={{ fontSize: 15, color: "var(--mid-gray)", marginBottom: 40, lineHeight: 1.7 }}>Be first to access launches, exclusive offers, and editorial stories curated for those who appreciate design.</p>
            <div style={{ display: "flex", maxWidth: 480, margin: "0 auto" }} className="nl-form">
              <input type="email" placeholder="Your email address" style={{ flex: 1, background: "var(--black)", border: "1px solid var(--border)", borderRight: "none", padding: "14px 20px", fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "var(--warm-white)", outline: "none" }} />
              <button style={{ background: "var(--gold)", border: "1px solid var(--gold)", color: "var(--black)", padding: "14px 28px", fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500, cursor: "pointer", whiteSpace: "nowrap" }}>Subscribe</button>
            </div>
            <p style={{ fontSize: 11, color: "var(--mid-gray)", marginTop: 16 }}>By subscribing you agree to our Privacy Policy. Unsubscribe anytime.</p>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @media(max-width:1100px){
          .hero-grid{grid-template-columns:1fr!important}
          .hero-left{min-height:70vh!important;padding:140px 32px 60px!important}
          .hero-right{grid-template-columns:1fr 1fr!important;grid-template-rows:320px!important}
          .story-grid{grid-template-columns:1fr!important}
          .show-grid{grid-template-columns:1fr!important}
          .prod-grid{grid-template-columns:repeat(2,1fr)!important}
          .coll-grid{grid-template-columns:repeat(2,1fr)!important;grid-template-rows:auto!important}
          .coll-grid > a:first-child{grid-row:auto!important}
          .rev-grid{grid-template-columns:1fr!important}
        }
        @media(max-width:768px){
          .prod-grid{grid-template-columns:1fr 1fr!important;gap:16px!important}
          .jour-grid{grid-template-columns:1fr!important}
          .nl-form{flex-direction:column!important}
          .nl-form input{border-right:1px solid var(--border)!important}
        }
        @media(max-width:480px){
          .hero-left{padding:120px 24px 48px!important}
          .coll-grid{grid-template-columns:1fr!important}
          .prod-grid{grid-template-columns:1fr!important}
        }
      `}</style>
    </>
  );
}
