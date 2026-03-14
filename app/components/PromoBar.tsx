"use client";
import { useState, useEffect } from "react";

const promos = [
  { bold: "15% OFF", text: " Any 2 Items" },
  { bold: "Free Gift", text: " on Orders Over $199" },
  { bold: "Free Shipping", text: " on Orders Over $99" },
];

export default function PromoBar() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setCurrent(c => (c + 1) % promos.length), 3500);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ background: "var(--charcoal)", borderBottom: "1px solid var(--border)" }}>
      {/* Desktop */}
      <div className="hidden md:flex" style={{ maxWidth: 1440, margin: "0 auto", height: 38 }}>
        {promos.map((p, i) => (
          <div key={i} className="flex-1 flex items-center justify-center text-center"
            style={{ fontSize: 11, letterSpacing: "0.13em", textTransform: "uppercase", color: "var(--light-gray)", borderRight: i < promos.length - 1 ? "1px solid var(--border)" : "none" }}>
            <span style={{ color: "var(--gold)", marginRight: 4 }}>{p.bold}</span>{p.text}
          </div>
        ))}
      </div>
      {/* Mobile */}
      <div className="flex md:hidden items-center justify-center" style={{ height: 38 }}>
        <div style={{ fontSize: 11, letterSpacing: "0.13em", textTransform: "uppercase", color: "var(--light-gray)", transition: "opacity 0.4s" }}>
          <span style={{ color: "var(--gold)" }}>{promos[current].bold}</span>{promos[current].text}
        </div>
      </div>
    </div>
  );
}
