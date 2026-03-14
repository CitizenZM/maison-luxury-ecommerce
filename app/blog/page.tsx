import PromoBar from "../components/PromoBar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";

const posts = [
  { cat: "Gifting", title: "How to Build a Premium Gift Set That Actually Impresses", excerpt: "The art of gifting well isn't about price — it's about curation, presentation, and knowing what the recipient truly values.", date: "Dec 12, 2024", read: "5 min read", img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80" },
  { cat: "Materials", title: "Material Guide: What Separates Good from Genuinely Luxury", excerpt: "We break down the indicators of true material quality — from tanning processes to thread count — so you know exactly what you're buying.", date: "Dec 5, 2024", read: "8 min read", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80" },
  { cat: "Brand Stories", title: "Behind the Design of Our Signature Collection", excerpt: "Creative Director Isabelle Moreau walks through the inspirations, prototypes, and decisions that shaped our most iconic range.", date: "Nov 28, 2024", read: "6 min read", img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80" },
  { cat: "Lifestyle", title: "How to Build an Elegant At-Home Ritual", excerpt: "Your morning and evening routines are an expression of how you value yourself. Here's how to elevate them with intention.", date: "Nov 20, 2024", read: "4 min read", img: "https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?w=800&q=80" },
  { cat: "Guides", title: "5 Signs of Better Product Craftsmanship", excerpt: "When you're investing in quality, these are the details that separate products built to last from those built to impress in the shop.", date: "Nov 14, 2024", read: "5 min read", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80" },
  { cat: "Gifting", title: "Why Material Choice Changes Everything", excerpt: "Material is not a detail. It's the foundation of how a product feels, ages, and performs — and why cheap materials always reveal themselves.", date: "Nov 7, 2024", read: "6 min read", img: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=800&q=80" },
];

const cats = ["All", "Guides", "Materials", "Gifting", "Lifestyle", "Brand Stories"];

export default function BlogPage() {
  return (
    <>
      <PromoBar />
      <Header />
      <div style={{ paddingTop: 106, background: "var(--black)" }}>
        {/* Hero */}
        <div style={{ background: "var(--charcoal)", borderBottom: "1px solid var(--border)", padding: "70px 80px 60px" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto" }}>
            <p className="section-label">The Journal</p>
            <h1 className="font-serif" style={{ fontSize: "clamp(40px,5vw,68px)", fontWeight: 300, lineHeight: 1.05, marginBottom: 16 }}>
              Editorial <em style={{ color: "var(--gold)" }}>Stories</em>
            </h1>
            <p style={{ fontSize: 15, color: "var(--light-gray)", maxWidth: 500, lineHeight: 1.7 }}>Guides, insights, and stories from inside the brand.</p>
            {/* Cat pills */}
            <div style={{ display: "flex", gap: 8, marginTop: 36, flexWrap: "wrap" }}>
              {cats.map(c => (
                <span key={c} style={{ padding: "7px 18px", border: "1px solid var(--border)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--light-gray)", cursor: "pointer" }}>{c}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Featured */}
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "80px 80px 0" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 2, marginBottom: 2 }} className="feat-grid">
            <div style={{ position: "relative", overflow: "hidden", aspectRatio: "16/9", background: "var(--charcoal)" }}>
              <img src={posts[0].img} alt={posts[0].title} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.55)", transition: "transform 0.7s" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "48px 40px", background: "linear-gradient(to top, rgba(10,10,10,0.95), transparent)" }}>
                <span style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)" }}>{posts[0].cat}</span>
                <h2 className="font-serif" style={{ fontSize: "clamp(22px,2.5vw,34px)", fontWeight: 400, color: "var(--warm-white)", lineHeight: 1.25, margin: "12px 0 16px" }}>{posts[0].title}</h2>
                <p style={{ fontSize: 13, color: "var(--light-gray)", marginBottom: 20, lineHeight: 1.6 }}>{posts[0].excerpt}</p>
                <a href="#" style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gold)", textDecoration: "none" }}>Read Article →</a>
              </div>
            </div>
            <div style={{ position: "relative", overflow: "hidden", background: "var(--charcoal)" }}>
              <img src={posts[1].img} alt={posts[1].title} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.55)" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "32px 28px", background: "linear-gradient(to top, rgba(10,10,10,0.95), transparent)" }}>
                <span style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)" }}>{posts[1].cat}</span>
                <h2 className="font-serif" style={{ fontSize: 24, fontWeight: 400, color: "var(--warm-white)", lineHeight: 1.25, margin: "10px 0 16px" }}>{posts[1].title}</h2>
                <a href="#" style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gold)", textDecoration: "none" }}>Read →</a>
              </div>
            </div>
          </div>
          {/* Rest */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 2 }} className="blog-grid">
            {posts.slice(2).map((p, i) => (
              <div key={i} style={{ background: "var(--charcoal)", padding: 32 }}>
                <div style={{ height: 200, overflow: "hidden", marginBottom: 24 }}>
                  <img src={p.img} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.7)" }} />
                </div>
                <div style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 10 }}>{p.cat}</div>
                <h3 className="font-serif" style={{ fontSize: 20, fontWeight: 400, color: "var(--warm-white)", lineHeight: 1.3, marginBottom: 12 }}>{p.title}</h3>
                <p style={{ fontSize: 13, color: "var(--mid-gray)", lineHeight: 1.7, marginBottom: 20 }}>{p.excerpt}</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 11, color: "var(--mid-gray)" }}>{p.date} · {p.read}</span>
                  <a href="#" style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--gold)", textDecoration: "none" }}>Read →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ height: 80 }} />
      </div>
      <Footer />
      <style>{`@media(max-width:1100px){.feat-grid,.blog-grid{grid-template-columns:1fr!important}}@media(max-width:768px){.blog-grid{grid-template-columns:1fr!important}}`}</style>
    </>
  );
}
