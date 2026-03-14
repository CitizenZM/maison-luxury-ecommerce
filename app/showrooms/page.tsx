import PromoBar from "../components/PromoBar";
import Header from "../components/Header";
import Footer from "../components/Footer";

const showrooms = [
  { city: "Paris", country: "France", partner: "Maison Blanc Boutique", desc: "Our flagship European partner on Rue du Faubourg Saint-Honoré. Full collection including exclusive colourways.", address: "24 Rue du Faubourg Saint-Honoré, 75008", img: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=700&q=80" },
  { city: "Tokyo", country: "Japan", partner: "Shinjuku Design Studio", desc: "Curated lifestyle showroom focused on the Signature and Midnight collections. Appointment recommended.", address: "3-14-1 Shinjuku, Shinjuku-ku, Tokyo", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80" },
  { city: "New York", country: "USA", partner: "The Collective NYC", desc: "Multi-brand premium retail in SoHo. Walk-in welcome. Best Sellers always in stock.", address: "152 Mercer Street, New York, NY 10012", img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=700&q=80" },
  { city: "London", country: "United Kingdom", partner: "Kensington Concept Store", desc: "Lifestyle-led boutique in the heart of Notting Hill. Gift wrapping available on all purchases.", address: "88 Portobello Road, London W11 2QD", img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=700&q=80" },
  { city: "Milan", country: "Italy", partner: "Studio Forma", desc: "Design-forward showroom in the Brera design district. Selected collaborations and archive pieces.", address: "Via Brera 14, 20121 Milan", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700&q=80" },
  { city: "Seoul", country: "South Korea", partner: "Gangnam Atelier", desc: "Curated space in Gangnam focusing on accessories and the Limited Edition range.", address: "123 Apgujeong-ro, Gangnam-gu, Seoul", img: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=700&q=80" },
];

export default function ShowroomsPage() {
  return (
    <>
      <PromoBar />
      <Header />
      <div style={{ paddingTop: 106, background: "var(--black)" }}>
        {/* Hero */}
        <div style={{ background: "var(--charcoal)", borderBottom: "1px solid var(--border)", padding: "70px 80px 60px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", fontFamily: "'Cormorant Garamond',serif", fontSize: 180, fontWeight: 300, color: "rgba(200,162,106,0.04)", right: 0, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>WORLD</div>
          <div style={{ maxWidth: 1440, margin: "0 auto" }}>
            <p className="section-label">Experience In Person</p>
            <h1 className="font-serif" style={{ fontSize: "clamp(40px,5vw,68px)", fontWeight: 300, lineHeight: 1.05, marginBottom: 16 }}>
              Find a <em style={{ color: "var(--gold)" }}>Showroom</em>
            </h1>
            <p style={{ fontSize: 15, color: "var(--light-gray)", maxWidth: 560, lineHeight: 1.7 }}>Experience the collection in person through selected boutiques, showrooms, and retail partners across global markets.</p>
          </div>
        </div>

        {/* Grid */}
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "80px 80px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 2 }} className="sr-grid">
            {showrooms.map((s) => (
              <div key={s.city} style={{ position: "relative", overflow: "hidden", background: "var(--charcoal)" }}>
                <div style={{ height: 240, overflow: "hidden" }}>
                  <img src={s.img} alt={s.city} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s", filter: "brightness(0.6)" }} />
                </div>
                <div style={{ padding: "28px 28px 32px", borderTop: "1px solid var(--border)" }}>
                  <div style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 8 }}>{s.country}</div>
                  <h2 className="font-serif" style={{ fontSize: 28, fontWeight: 400, color: "var(--warm-white)", marginBottom: 6 }}>{s.city}</h2>
                  <div style={{ fontSize: 12, color: "var(--bronze)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>{s.partner}</div>
                  <p style={{ fontSize: 13, color: "var(--light-gray)", lineHeight: 1.7, marginBottom: 16 }}>{s.desc}</p>
                  <p style={{ fontSize: 12, color: "var(--mid-gray)", marginBottom: 24 }}>📍 {s.address}</p>
                  <a href="#" className="btn-gold" style={{ fontSize: 10 }}><span>Visit Partner →</span></a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dealer Inquiry */}
        <div style={{ background: "var(--charcoal)", borderTop: "1px solid var(--border)", padding: "64px 80px" }}>
          <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
            <p className="section-label" style={{ justifyContent: "center" }}>Partnerships</p>
            <h2 className="font-serif" style={{ fontSize: "clamp(28px,3vw,40px)", fontWeight: 300, marginBottom: 16 }}>Interested in Carrying <em style={{ color: "var(--gold)" }}>Maison</em>?</h2>
            <p style={{ fontSize: 14, color: "var(--mid-gray)", marginBottom: 32, lineHeight: 1.7 }}>We work with a select number of premium retail partners worldwide. If you represent a boutique or design space and believe in what we stand for, we'd love to hear from you.</p>
            <a href="mailto:partnerships@maison.com" className="btn-gold"><span>Contact Partnerships Team</span></a>
          </div>
        </div>
      </div>
      <Footer />
      <style>{`@media(max-width:1100px){.sr-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:640px){.sr-grid{grid-template-columns:1fr!important}}`}</style>
    </>
  );
}
