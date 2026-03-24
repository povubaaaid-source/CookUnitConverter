import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | CookingConverter",
  description: "Learn why CookingConverter was built and how we calculate the most accurate baking measurements.",
};

export default function AboutPage() {
  return (
    <div className="container" style={{ padding: "3rem 0", maxWidth: 800 }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "1.5rem" }}>About CookingConverter</h1>
      <div style={{ color: "var(--color-text-secondary)", lineHeight: 1.8 }}>
        <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
          CookingConverter was built to solve a single, frustrating problem in baking: <strong>generic volume-to-weight conversions don&apos;t work.</strong>
        </p>
        
        <h2 style={{ fontSize: "1.5rem", marginTop: "2.5rem", marginBottom: "1rem", color: "var(--color-text)" }}>Why most converters are wrong</h2>
        <p>
          If you search Google for &quot;1 cup to grams&quot;, you&apos;ll get a generic answer (often 236 or 250 grams). This is mathematically correct for <em>water</em>, but highly incorrect for almost everything you bake with. 
        </p>
        <p style={{ marginTop: "1rem" }}>
          Ingredients have different densities:
        </p>
        <ul style={{ paddingLeft: "1.5rem", marginTop: "0.5rem", marginBottom: "1rem" }}>
          <li>1 cup of water = 237g</li>
          <li>1 cup of all-purpose flour = 125g</li>
          <li>1 cup of honey = 340g</li>
          <li>1 cup of cocoa powder = 85g</li>
        </ul>
        <p>
          Substituting 250g of flour when a recipe calls for 1 cup will result in a dry, dense, and frankly inedible cake because you added twice as much flour as the recipe designer intended.
        </p>

        <h2 style={{ fontSize: "1.5rem", marginTop: "2.5rem", marginBottom: "1rem", color: "var(--color-text)" }}>How we built this</h2>
        <p>
          We aggregated data from professional culinary institutes, government food databases, and expert baking resources to build an ingredient-specific database. 
        </p>
        <p style={{ marginTop: "1rem" }}>
          Every single converter on this site pulls from that database. When you convert &quot;cups to grams&quot; for almond flour, you get a completely different mathematical formula than when you convert for brown sugar. We also explicitly state the measurement method used to find that density (e.g., &quot;spoon and level&quot; vs &quot;packed&quot;).
        </p>

        <div className="card" style={{ padding: "1.5rem", marginTop: "2.5rem", background: "linear-gradient(135deg,#fff8f4,#fef0e6)", border: "1px solid #f5d9c5" }}>
          <h3 style={{ fontSize: "1.25rem", color: "var(--color-text)", marginBottom: "0.5rem" }}>Our Mission</h3>
          <p style={{ margin: 0, color: "var(--color-text-secondary)" }}>
            To be the final, definitive reference for kitchen measurements on the internet, helping home bakers achieve professional, consistent results through precise weight-based baking.
          </p>
        </div>
      </div>
    </div>
  );
}
