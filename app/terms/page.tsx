import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for CookingConverter.",
};

export default function TermsPage() {
  return (
    <div className="container" style={{ padding: "3rem 0", maxWidth: 800 }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "1.5rem" }}>Terms of Service</h1>
      <div style={{ color: "var(--color-text-secondary)", lineHeight: 1.8 }}>
        <p><strong>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric'})}</strong></p>
        
        <h2 style={{ fontSize: "1.5rem", marginTop: "2rem", marginBottom: "1rem", color: "var(--color-text)" }}>1. Terms</h2>
        <p>By accessing the website at cookingconverter.app, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.</p>

        <h2 style={{ fontSize: "1.5rem", marginTop: "2rem", marginBottom: "1rem", color: "var(--color-text)" }}>2. Disclaimer of Accuracy</h2>
        <p>The materials and conversions on CookingConverter&apos;s website are provided on an &apos;as is&apos; basis. While we strive to provide the most mathematically accurate cooking conversions based on established culinary density references, actual kitchen results may vary based on humidity, ingredient variations (like coarse vs fine salt, varying moisture content in flour), and specific measuring techniques. CookingConverter makes no warranties, expressed or implied, regarding exactly replicating commercial or professional kitchen results.</p>
        
        <h2 style={{ fontSize: "1.5rem", marginTop: "2rem", marginBottom: "1rem", color: "var(--color-text)" }}>3. Limitations</h2>
        <p>In no event shall CookingConverter or its suppliers be liable for any damages (including, without limitation, ruined recipes, loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on CookingConverter&apos;s website.</p>

        <h2 style={{ fontSize: "1.5rem", marginTop: "2rem", marginBottom: "1rem", color: "var(--color-text)" }}>4. Revisions and Errata</h2>
        <p>The materials appearing on CookingConverter&apos;s website could include technical, typographical, or photographic errors. CookingConverter does not warrant that any of the materials on its website are accurate, complete or current. We may make changes to the materials contained on its website at any time without notice.</p>
      </div>
    </div>
  );
}
