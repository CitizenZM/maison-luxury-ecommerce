"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, User, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop", mega: true },
  { label: "Sale", href: "/sale" },
  { label: "Gift Card", href: "/gift-card" },
  { label: "Showrooms", href: "/showrooms" },
  { label: "Blog", href: "/blog" },
];

const megaMenu = [
  { title: "Collections", links: ["Best Sellers", "New Arrivals", "Signature Collection", "Limited Edition"] },
  { title: "Category", links: ["Gift Sets", "Accessories", "Apparel", "Travel Essentials"] },
  { title: "Featured", links: ["Holiday Gift Edit", "Midnight Collection", "Atelier Series", "Core Collection"] },
  { title: "Quick Links", links: ["View All Products", "Gift Finder", "Bundle & Save", "Gift Cards"] },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <header style={{
        position: "fixed",
        top: 38,
        left: 0, right: 0,
        zIndex: 99,
        background: scrolled ? "rgba(10,10,10,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "none",
        transition: "background 0.4s, backdrop-filter 0.4s",
      }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 48px", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <Link href="/" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 400, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--warm-white)", textDecoration: "none" }}>
            MAIS<span style={{ color: "var(--gold)" }}>ON</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex" style={{ gap: 32, alignItems: "center" }}>
            {navLinks.map(link => link.mega ? (
              <div key={link.label} style={{ position: "relative" }}
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}>
                <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--light-gray)", display: "flex", alignItems: "center", gap: 4, fontFamily: "'DM Sans',sans-serif", padding: 0 }}>
                  {link.label} <ChevronDown size={12} />
                </button>
                {megaOpen && (
                  <div style={{ position: "fixed", top: 106, left: 0, right: 0, background: "rgba(10,10,10,0.98)", backdropFilter: "blur(16px)", borderTop: "1px solid var(--border)", padding: "40px 48px", zIndex: 200 }}>
                    <div style={{ maxWidth: 1440, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 40 }}>
                      {megaMenu.map(col => (
                        <div key={col.title}>
                          <h4 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 16, fontWeight: 500 }}>{col.title}</h4>
                          {col.links.map(l => (
                            <Link key={l} href="/shop" style={{ display: "block", fontSize: 13, color: "var(--light-gray)", textDecoration: "none", padding: "6px 0", letterSpacing: "0.03em" }} onClick={() => setMegaOpen(false)}>{l}</Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link key={link.label} href={link.href} style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--light-gray)", textDecoration: "none" }}>{link.label}</Link>
            ))}
          </nav>

          {/* Actions */}
          <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
            <button style={{ background: "none", border: "none", color: "var(--light-gray)", cursor: "pointer" }}><Search size={18} /></button>
            <Link href="/account" style={{ color: "var(--light-gray)" }}><User size={18} /></Link>
            <Link href="/cart" style={{ color: "var(--light-gray)", position: "relative" }}>
              <ShoppingBag size={18} />
              <span style={{ position: "absolute", top: -6, right: -8, width: 16, height: 16, background: "var(--gold)", color: "var(--black)", borderRadius: "50%", fontSize: 9, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>2</span>
            </Link>
            <button className="md:hidden" style={{ background: "none", border: "none", color: "var(--warm-white)", cursor: "pointer" }} onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(10,10,10,0.98)", zIndex: 150, paddingTop: 120, paddingLeft: 32, paddingRight: 32 }}>
          {navLinks.map(link => (
            <Link key={link.label} href={link.href} onClick={() => setMobileOpen(false)}
              style={{ display: "block", fontFamily: "'Cormorant Garamond',serif", fontSize: 36, fontWeight: 300, color: "var(--warm-white)", textDecoration: "none", padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
              {link.label}
            </Link>
          ))}
          <div style={{ marginTop: 40, display: "flex", gap: 16 }}>
            <Link href="/shop" onClick={() => setMobileOpen(false)} className="btn-gold"><span>Shop Now</span></Link>
          </div>
        </div>
      )}
    </>
  );
}
