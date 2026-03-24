import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import { ingredients, getIngredientBySlug } from "@/data/ingredients";
import { conversionTypes } from "@/data/conversions";
import { convert } from "@/lib/convert";

interface Props { params: Promise<{ ingredient: string }> }

export async function generateStaticParams() {
  return ingredients.map((i) => ({ ingredient: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ingredient: ingSlug } = await params;
  const ing = getIngredientBySlug(ingSlug);
  if (!ing) return {};
  return {
    title: `${ing.name} Conversions — Cups, Grams, Ounces & More`,
    description: `All conversions for ${ing.name}. Cups to grams, tablespoons to ml, ounces to grams, and more. ${ing.seoDescription}`,
    alternates: { canonical: `https://cookingconverter.app/ingredient/${ing.slug}` },
  };
}

export default async function IngredientHubPage({ params }: Props) {
  const { ingredient: ingSlug } = await params;
  const ing = getIngredientBySlug(ingSlug);
  if (!ing) notFound();

  return (
    <div style={{ padding: "2rem 0 3rem" }}>
      <div className="container">
        <Breadcrumb crumbs={[
          { label: "Home", href: "/" },
          { label: "Ingredients" },
          { label: ing.name },
        ]} />

        <h1 style={{ fontSize: "clamp(1.75rem,4vw,2.5rem)", marginBottom: "0.75rem" }}>
          {ing.name} — All Conversions
        </h1>
        <p style={{ color: "var(--color-text-secondary)", marginBottom: "0.5rem", lineHeight: 1.7 }}>
          {ing.description}
        </p>
        <p style={{ color: "var(--color-text-secondary)", marginBottom: "2rem", fontSize: "0.875rem" }}>
          📏 Standard measurement: <strong>{ing.measurementMethod}</strong> · Density: <strong>{ing.densities.cup}g per cup</strong>
        </p>

        {/* Tip card */}
        <div className="card" style={{ padding: "1.25rem 1.5rem", marginBottom: "2rem", background: "linear-gradient(135deg,#fff8f4,#fef0e6)", border: "1px solid #f5d9c5" }}>
          <p style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "var(--color-text-secondary)", margin: 0 }}>
            💡 <strong>Pro Tip:</strong> {ing.tip}
          </p>
        </div>

        {/* All conversions grid */}
        <h2 style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "1rem" }}>
          All Converter Pages for {ing.name}
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "0.875rem" }}>
          {conversionTypes.map((conv) => {
            const val = convert(1, conv.from, conv.to, ing);
            return (
              <Link
                key={conv.slug}
                href={`/${conv.slug}/${ing.slug}`}
                className="link-card-flat"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.375rem",
                  padding: "1.125rem 1.25rem",
                  background: "white",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius)",
                  textDecoration: "none",
                }}
              >
                <span style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--color-text)" }}>{conv.label}</span>
                <span style={{ fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: 600 }}>
                  1 {conv.fromLabel} = {val} {conv.toLabel}
                </span>
                <span style={{ fontSize: "0.75rem", color: "var(--color-text-secondary)" }}>View full converter →</span>
              </Link>
            );
          })}
        </div>

        {/* Notes */}
        <div className="card" style={{ padding: "1.25rem 1.5rem", marginTop: "2rem" }}>
          <h2 style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "0.5rem" }}>Measurement Notes</h2>
          <p style={{ fontSize: "0.875rem", color: "var(--color-text-secondary)", lineHeight: 1.75 }}>{ing.notes}</p>
        </div>
      </div>
    </div>
  );
}
