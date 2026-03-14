"use client";
import { useState } from "react";
import Link from "next/link";
import PromoBar from "../components/PromoBar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import TrustStrip from "../components/TrustStrip";

const allProducts = [
  { name: "The Classic Tote", desc: "Full-grain leather, brass hardware", price: 189, compare: 240, badge: "Best Seller", cat: "Accessories", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80" },
  { name: "Signature Candle Set", desc: "Hand-poured, 60hr burn time", price: 129, badge: "New", cat: "Gift Sets", img: "https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?w=600&q=80" },
  { name: "Atelier Sneaker", desc: "Merino wool upper, leather trim", price: 265, compare: 320, cat: "Apparel", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80" },
  { name: "Gift Box — Ritual Set", desc: "Curated for the discerning recipient", price: 199, badge: "Gift Ready", cat: "Gift Sets", img: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80" },
  { name: "Leather Card Holder", desc: "Slim profile, vegetable-tanned", price: 89, cat: "Accessories", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80" },
  { name: "Merino Scarf", desc: "Superfine merino, hand-finished", price: 145, badge: "New", cat: "Apparel", img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80" },
  { name: "Travel Candle Trio", desc: "Three signature scents, gift-ready", price: 98, cat: "Travel", img: "https://images.unsplash.com/photo-1592494804071-75c0b41f35d9?w=600&q=80" },
  { name: "Midnight Wallet", desc: "Limited — embossed calfskin", price: 175, badge: "Limited", cat: "Accessories", img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80" },
  { name: "Silk Pocket Square", desc: "Hand-rolled edges, 100% silk", price: 78, cat: "Accessories", img: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80" },
  { name: "Heritage Cap", desc: "Washed cotton, structured brim", price: 95, cat: "Apparel", img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80" },
  { name: "Ritual Gift Set — Gold", desc: "The ultimate curated bundle", price: 298, badge: "Best Seller", cat: "Gift Sets", img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80" },
  { name: "Signature Fragrance", desc: "Eau de parfum, 50ml", price: 220, cat: "Signature Pieces", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" },
];

const cats = ["All", "Accessories", "Apparel", "Gift Sets", "Signature Pieces", "Travel"];

export default function ShopPage() {
  const [activeCat, setActiveCat] = useState("All");
  const [sort, setSort] = useState("Featured");
  const filtered = allProducts.filter(p => activeCat === "All" || p.cat === activeCat);
  const sorted = [...filtered].sort((a, b) => sort === "Price: Low to High" ? a.price - b.price : sort === "Price: High to Low" ? b.price - a.price : 0);

  return (
    <>
      <PromoBar />
      <Header />
      <div style={{ paddingTop: 106, background: "var(--black)", minHeight: "100vh" }}>
        {/* Hero */}
        <div style={{ background: "var(--charcoal)", borderBottom: "1px solid var(--border)", padding: "60px 48px 48px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", fontFamily: "'Cormorant Garamond',serif", fontSize: 200, fontWeight: 300, color: "rgba(200,162,106,0.04)", right: -20, top: "50%", transform: "translateY(-50%)", letterSpacing: "-0.05em", pointerEvents: "none", userSelect: "none" }}>SHOP</div>
          <div style={{ maxWidth: 1440, margin: "0 auto", position: "relative" }}>
            <p className="section-label">The Collection</p>
            <h1 className="font-serif" style={{ fontSize: "clamp(40px,5vw,68px)", fontWeight: 300, lineHeight: 1.05, marginBottom: 16 }}>
              Shop the <em style={{ color: "var(--gold)" }}>Collection</em>
            </h1>
            <p style={{ fontSize: 15, color: "var(--light-gray)", lineHeight: 1.7 }}>Explore signature pieces, best sellers, and refined essentials designed to last.</p>
          </div>
        </div>
        {/* Filters */}
        <div style={{ borderBottom: "1px solid var(--border)", background: "var(--charcoal)" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 48px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 58, gap: 16, flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 4 }}>
              {cats.map(c => (
                <button key={c} onClick={() => setActiveCat(c)} style={{ padding: "8px 18px", border: "1px solid", borderColor: activeCat === c ? "var(--gold)" : "transparent", background: activeCat === c ? "transparent" : "transparent", color: activeCat === c ? "var(--gold)" : "var(--mid-gray)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", transition: "all 0.2s" }}>{c}</button>
              ))}
            </div>
            <select value={sort} onChange={e => setSort(e.target.value)} style={{ background: "var(--black)", border: "1px solid var(--border)", color: "var(--light-gray)", padding: "8px 16px", fontSize: 12, fontFamily: "'DM Sans',sans-serif", outline: "none", cursor: "pointer" }}>
              {["Featured", "Best Selling", "Newest", "Price: Low to High", "Price: High to Low"].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
        {/* Grid */}
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "64px 48px" }}>
          <p style={{ fontSize: 12, color: "var(--mid-gray)", marginBottom: 32, letterSpacing: "0.05em" }}>{sorted.length} Products</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 28 }} className="shop-grid">
            {sorted.map((p) => (
              <div key={p.name} className="product-card" style={{ cursor: "pointer" }}>
                <div style={{ position: "relative", overflow: "hidden", background: "var(--charcoal)", marginBottom: 20, aspectRatio: "3/4" }}>
                  <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }} />
                  {p.badge && <span style={{ position: "absolute", top: 16, left: 16, background: "var(--gold)", color: "var(--black)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", padding: "5px 10px", fontWeight: 500 }}>{p.badge}</span>}
                  <div className="quick-add" style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(10,10,10,0.92)", borderTop: "1px solid var(--border)", padding: 14, textAlign: "center", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", transform: "translateY(100%)", transition: "transform 0.3s ease" }}>Quick Add to Cart</div>
                </div>
                <div className="font-serif" style={{ fontSize: 18, color: "var(--warm-white)", marginBottom: 5 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "var(--mid-gray)", marginBottom: 10 }}>{p.desc}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 15, color: "var(--warm-white)" }}>${p.price}</span>
                  {p.compare && <span style={{ fontSize: 12, color: "var(--mid-gray)", textDecoration: "line-through" }}>${p.compare}</span>}
                </div>
                <style>{`.product-card:hover img{transform:scale(1.06)!important}.product-card:hover .quick-add{transform:translateY(0)!important}`}</style>
              </div>
            ))}
          </div>
        </div>
      </div>
      <TrustStrip />
      <Footer />
      <style>{`@media(max-width:1100px){.shop-grid{grid-template-columns:repeat(3,1fr)!important}}@media(max-width:768px){.shop-grid{grid-template-columns:repeat(2,1fr)!important}}`}</style>
    </>
  );
}
