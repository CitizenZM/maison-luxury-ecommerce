"use client";
import { useState } from "react";
import PromoBar from "../components/PromoBar";
import Header from "../components/Header";
import Footer from "../components/Footer";

const amounts = [50, 100, 150, 200, 300, 500];

export default function GiftCardPage() {
  const [selected, setSelected] = useState(100);
  const [custom, setCustom] = useState("");
  return (
    <>
      <PromoBar />
      <Header />
      <div style={{ paddingTop: 106, background: "var(--black)", minHeight: "100vh" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 48px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="gc-grid">
          {/* Preview */}
          <div style={{ position: "relative", aspectRatio: "16/10", background: "linear-gradient(135deg, var(--charcoal) 0%, #1a1209 100%)", border: "1px solid var(--border)", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 40, overflow: "hidden" }}>
            <div style={{ position: "absolute", fontFamily: "'Cormorant Garamond',serif", fontSize: 160, color: "rgba(200,162,106,0.06)", right: -20, bottom: -30, lineHeight: 1, pointerEvents: "none" }}>M</div>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, letterSpacing: "0.2em", textTransform: "uppercase" }}>MAIS<span style={{ color: "var(--gold)" }}>ON</span></div>
            <div>
              <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--mid-gray)", marginBottom: 8 }}>Gift Card</div>
              <div className="font-serif" style={{ fontSize: 52, color: "var(--gold)", fontWeight: 300, lineHeight: 1 }}>${custom || selected}</div>
            </div>
          </div>
          {/* Form */}
          <div>
            <p className="section-label">For Someone Special</p>
            <h1 className="font-serif" style={{ fontSize: "clamp(32px,4vw,52px)", fontWeight: 300, marginBottom: 16 }}>
              Gift <em style={{ color: "var(--gold)" }}>Cards</em>
            </h1>
            <p style={{ fontSize: 14, color: "var(--light-gray)", lineHeight: 1.7, marginBottom: 36 }}>Give them the freedom to choose. Our gift cards never expire and can be used across the full Maison collection.</p>
            <div style={{ marginBottom: 28 }}>
              <label style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--mid-gray)", display: "block", marginBottom: 14 }}>Select Amount</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
                {amounts.map(a => (
                  <button key={a} onClick={() => { setSelected(a); setCustom(""); }} style={{ padding: "12px", border: "1px solid", borderColor: selected === a && !custom ? "var(--gold)" : "var(--border)", background: "transparent", color: selected === a && !custom ? "var(--gold)" : "var(--light-gray)", fontFamily: "'Cormorant Garamond',serif", fontSize: 20, fontWeight: 300, cursor: "pointer", transition: "all 0.2s" }}>${a}</button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: 32 }}>
              <label style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--mid-gray)", display: "block", marginBottom: 10 }}>Or Enter Custom Amount</label>
              <input type="number" placeholder="e.g. 250" value={custom} onChange={e => { setCustom(e.target.value); setSelected(0); }} style={{ width: "100%", background: "var(--charcoal)", border: "1px solid var(--border)", padding: "13px 16px", color: "var(--warm-white)", fontSize: 15, fontFamily: "'DM Sans',sans-serif", outline: "none" }} />
            </div>
            <button className="btn-gold" style={{ width: "100%", justifyContent: "center", fontSize: 12 }}><span>Add to Cart — ${custom || selected}</span></button>
            <p style={{ fontSize: 12, color: "var(--mid-gray)", marginTop: 16, lineHeight: 1.6 }}>Delivered digitally via email. Gift cards never expire. Cannot be combined with discount codes.</p>
          </div>
        </div>
      </div>
      <Footer />
      <style>{`@media(max-width:768px){.gc-grid{grid-template-columns:1fr!important}}`}</style>
    </>
  );
}
