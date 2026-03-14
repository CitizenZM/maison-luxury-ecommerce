import PromoBar from "../components/PromoBar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";

const saleItems = [
  { name: "Atelier Sneaker", desc: "Merino wool upper, leather trim", price: 189, was: 265, save: 76, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80" },
  { name: "Classic Tote — Tan", desc: "Last season colourway", price: 139, was: 189, save: 50, img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80" },
  { name: "Merino Scarf — Ivory", desc: "End of season clearance", price: 89, was: 145, save: 56, img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80" },
  { name: "Travel Candle Trio", desc: "Three signature scents", price: 65, was: 98, save: 33, img: "https://images.unsplash.com/photo-1592494804071-75c0b41f35d9?w=600&q=80" },
  { name: "Heritage Cap — Stone", desc: "Washed cotton, structured", price: 62, was: 95, save: 33, img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80" },
  { name: "Leather Card Holder — Cognac", desc: "Archive colourway", price: 55, was: 89, save: 34, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80" },
];

export default function SalePage() {
  return (
    <>
      <PromoBar />
      <Header />
      <div style={{ paddingTop: 106, background: "var(--black)", minHeight: "100vh" }}>
        <div style={{ background: "linear-gradient(135deg, var(--charcoal), #1a1209)", borderBottom: "1px solid var(--border)", padding: "70px 80px 60px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", fontFamily: "'Cormorant Garamond',serif", fontSize: 200, color: "rgba(200,162,106,0.05)", right: 0, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>SALE</div>
          <div style={{ maxWidth: 1440, margin: "0 auto" }}>
            <p className="section-label">End of Season</p>
            <h1 className="font-serif" style={{ fontSize: "clamp(40px,5vw,68px)", fontWeight: 300, lineHeight: 1.05, marginBottom: 12 }}>
              The <em style={{ color: "var(--gold)" }}>Sale</em> Edit
            </h1>
            <p style={{ fontSize: 15, color: "var(--light-gray)", lineHeight: 1.7 }}>Archive pieces and end-of-season items at reduced prices. All final sale.</p>
          </div>
        </div>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "72px 80px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }} className="sale-grid">
            {saleItems.map((p) => (
              <div key={p.name} className="product-card" style={{ cursor: "pointer" }}>
                <div style={{ position: "relative", overflow: "hidden", background: "var(--charcoal)", marginBottom: 20, aspectRatio: "3/4" }}>
                  <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s" }} />
                  <span style={{ position: "absolute", top: 16, left: 16, background: "#c0392b", color: "#fff", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", padding: "5px 10px", fontWeight: 500 }}>Save ${p.save}</span>
                  <div className="quick-add" style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(10,10,10,0.92)", borderTop: "1px solid var(--border)", padding: 14, textAlign: "center", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", transform: "translateY(100%)", transition: "transform 0.3s ease" }}>Add to Cart — ${p.price}</div>
                </div>
                <div className="font-serif" style={{ fontSize: 18, color: "var(--warm-white)", marginBottom: 5 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "var(--mid-gray)", marginBottom: 10 }}>{p.desc}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 16, color: "var(--warm-white)" }}>${p.price}</span>
                  <span style={{ fontSize: 13, color: "var(--mid-gray)", textDecoration: "line-through" }}>${p.was}</span>
                  <span style={{ fontSize: 11, color: "#e74c3c", letterSpacing: "0.05em" }}>{Math.round((p.save/p.was)*100)}% off</span>
                </div>
                <style>{`.product-card:hover img{transform:scale(1.06)!important}.product-card:hover .quick-add{transform:translateY(0)!important}`}</style>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
      <style>{`@media(max-width:900px){.sale-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:600px){.sale-grid{grid-template-columns:1fr!important}}`}</style>
    </>
  );
}
