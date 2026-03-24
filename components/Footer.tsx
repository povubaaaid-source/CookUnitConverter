import Link from "next/link";
import { conversionTypes } from "@/data/conversions";

export default function Footer() {
  return (
    <footer style={{
      background: "#1A1A1A",
      color: "#a0a0a0",
      padding: "3rem 0 2rem",
      marginTop: "4rem",
    }}>
      <div className="container-wide">
        {/* Top row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem", marginBottom: "2.5rem" }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
              <span style={{ fontSize: "1.5rem" }}>🍳</span>
              <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.1rem", color: "white" }}>CookingConverter</span>
            </div>
            <p style={{ fontSize: "0.875rem", lineHeight: 1.7 }}>
              The most accurate cooking unit converter. Ingredient-specific measurements for perfect recipes every time.
            </p>
          </div>

          {/* Conversions */}
          <div>
            <h3 style={{ color: "white", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.875rem" }}>Converters</h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {conversionTypes.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}`} className="link-text" style={{ fontSize: "0.875rem", color: "#a0a0a0" }}>
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 style={{ color: "white", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.875rem" }}>Ingredients</h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {["flours","sugars","fats","liquids","spices","others"].map((cat) => (
                <li key={cat}>
                  <Link href={`/category/${cat}`} className="link-text" style={{ fontSize: "0.875rem", color: "#a0a0a0", textTransform: "capitalize" }}>
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 style={{ color: "white", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.875rem" }}>Legal</h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {[
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
                { href: "/privacy-policy", label: "Privacy Policy" },
                { href: "/terms", label: "Terms of Service" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-text" style={{ fontSize: "0.875rem", color: "#a0a0a0" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div style={{ borderTop: "1px solid #2d2d2d", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ fontSize: "0.8rem" }}>© {new Date().getFullYear()} CookingConverter. All conversion data verified against culinary standards.</p>
          <p style={{ fontSize: "0.8rem" }}>Built for bakers, by bakers 🧁</p>
        </div>
      </div>
    </footer>
  );
}
