import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import { conversionTypes, getConversionBySlug } from "@/data/conversions";
import { ingredients } from "@/data/ingredients";
import { convert } from "@/lib/convert";

interface Props { params: Promise<{ conversion: string }> }

export async function generateStaticParams() {
  return conversionTypes.map((c) => ({ conversion: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { conversion: convSlug } = await params;
  const conv = getConversionBySlug(convSlug);
  if (!conv) return {};
  return {
    title: `${conv.label} Converter — All Ingredients`,
    description: `${conv.description} Choose from ${ingredients.length} ingredients including flour, sugar, butter, and more.`,
    alternates: { canonical: `https://cookingconverter.app/${conv.slug}` },
  };
}

export default async function ConversionCategoryPage({ params }: Props) {
  const { conversion: convSlug } = await params;
  const conv = getConversionBySlug(convSlug);
  if (!conv) notFound();

  const grouped: Record<string, typeof ingredients> = {};
  for (const ing of ingredients) {
    if (!grouped[ing.category]) grouped[ing.category] = [];
    grouped[ing.category].push(ing);
  }

  return (
    <div style={{ padding: "2rem 0 3rem" }}>
      <div className="container">
        <Breadcrumb crumbs={[
          { label: "Home", href: "/" },
          { label: conv.label },
        ]} />

        <h1 style={{ fontSize: "clamp(1.75rem,4vw,2.5rem)", marginBottom: "0.75rem" }}>
          {conv.label} Converter — All Ingredients
        </h1>
        <p style={{ color: "var(--color-text-secondary)", marginBottom: "2rem", fontSize: "0.95rem", lineHeight: 1.7 }}>
          {conv.description} Select an ingredient below for a dedicated converter page with exact measurements, conversion tables, and baking tips.
        </p>

        {Object.entries(grouped).map(([cat, ings]) => (
          <div key={cat} style={{ marginBottom: "2rem" }}>
            <h2 style={{ fontSize: "1.1rem", fontWeight: 700, textTransform: "capitalize", marginBottom: "0.875rem", color: "var(--color-primary-dark)" }}>
              {cat}
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "0.75rem" }}>
              {ings.map((ing) => {
                const val = convert(1, conv.from, conv.to, ing);
                return (
                  <Link
                    key={ing.slug}
                    href={`/${conv.slug}/${ing.slug}`}
                    className="link-card-flat"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "0.875rem 1.125rem",
                      background: "white",
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius)",
                      textDecoration: "none",
                    }}
                  >
                    <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>{ing.name}</span>
                    <span style={{ fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: 600 }}>
                      1 {conv.fromLabel} = {val} {conv.toLabel}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: `How to Convert ${conv.label}`,
        step: [
          { "@type": "HowToStep", text: "Select your ingredient from the list below" },
          { "@type": "HowToStep", text: `Enter the amount in ${conv.fromLabel}` },
          { "@type": "HowToStep", text: `The result in ${conv.toLabel} appears instantly` },
        ],
      }) }} />
    </div>
  );
}
