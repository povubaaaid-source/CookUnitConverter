import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist. Browse our cooking converters.",
};

export default function NotFound() {
  return (
    <div style={{ padding: "5rem 0", textAlign: "center" }}>
      <div className="container">
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🍳</div>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>Page Not Found</h1>
        <p style={{ color: "var(--color-text-secondary)", marginBottom: "2rem", lineHeight: 1.7 }}>
          Looks like this recipe doesn&apos;t exist. But we have thousands of cooking conversions ready for you.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" className="btn-primary">← Back to Home</Link>
          <Link href="/cups-to-grams" className="btn-secondary">Browse Converters</Link>
        </div>
      </div>
    </div>
  );
}
