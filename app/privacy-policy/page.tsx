import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for CookingConverter.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container" style={{ padding: "3rem 0", maxWidth: 800 }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "1.5rem" }}>Privacy Policy</h1>
      <div style={{ color: "var(--color-text-secondary)", lineHeight: 1.8 }}>
        <p><strong>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric'})}</strong></p>
        
        <h2 style={{ fontSize: "1.5rem", marginTop: "2rem", marginBottom: "1rem", color: "var(--color-text)" }}>1. Information We Collect</h2>
        <p>We do not collect any personal information (like names or emails) unless you explicitly provide it to us via our contact form. We do use industry-standard tracking technologies (like Google Analytics and Google AdSense) which collect non-personally identifiable information such as IP addresses, browser types, device types, and pages visited.</p>

        <h2 style={{ fontSize: "1.5rem", marginTop: "2rem", marginBottom: "1rem", color: "var(--color-text)" }}>2. Cookies and Web Beacons</h2>
        <p>CookingConverter uses cookies to store information about visitors&apos; preferences and to record user-specific information on which pages the site visitor accesses or visits. This customization helps optimize the user&apos;s experience on our site based on their browser type and other information.</p>
        
        <h2 style={{ fontSize: "1.5rem", marginTop: "2rem", marginBottom: "1rem", color: "var(--color-text)" }}>3. Google Analytics & AdSense</h2>
        <p>We use Google Analytics to analyze traffic to this site. We also use Google AdSense as a third-party vendor to serve ads on www.cookingconverter.app.</p>
        <ul style={{ paddingLeft: "1.5rem", marginTop: "0.5rem", marginBottom: "1rem" }}>
          <li>Google&apos;s use of the DART cookie enables it to serve ads to our users based on their visit to our site and other sites on the Internet.</li>
          <li>Users may opt out of the use of the DART cookie by visiting the Google Ad and Content Network privacy policy.</li>
        </ul>

        <h2 style={{ fontSize: "1.5rem", marginTop: "2rem", marginBottom: "1rem", color: "var(--color-text)" }}>4. Consent</h2>
        <p>By using our website, you hereby consent to our Privacy Policy and agree to its terms.</p>
      </div>
    </div>
  );
}
