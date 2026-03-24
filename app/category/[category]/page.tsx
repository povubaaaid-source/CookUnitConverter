import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import { ingredients, getIngredientsByCategory, categories } from "@/data/ingredients";
import { getConversionBySlug } from "@/data/conversions";
import { convert } from "@/lib/convert";

interface Props { params: Promise<{ category: string }> }

export async function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = categories.find(c => c.slug === category);
  if (!cat) return {};
  return {
    title: `${cat.name} — All Cooking Conversions`,
    description: `Convert ${cat.name.toLowerCase()} measurements. Cups to grams, tablespoons to ml, and more for ${getIngredientsByCategory(cat.slug as typeof cat.slug).length} ${cat.name.toLowerCase()}.`,
    alternates: { canonical: `https://cookingconverter.app/category/${cat.slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const cat = categories.find(c => c.slug === category);
  if (!cat) notFound();

  const ings = getIngredientsByCategory(cat.slug as typeof cat.slug);
  const cupsToGrams = getConversionBySlug("cups-to-grams")!;

  return (
    <div style={{ padding: "2rem 0 3rem" }}>
      <div className="container">
        <Breadcrumb crumbs={[
          { label: "Home", href: "/" },
          { label: "Categories" },
          { label: cat.name },
        ]} />
        <div style={{ display: "flex", alignItems: "center", gap: "0.875rem", marginBottom: "1rem" }}>
          <span style={{ fontSize: "2.5rem" }}>{cat.emoji}</span>
          <div>
            <h1 style={{ fontSize: "clamp(1.75rem,4vw,2.25rem)" }}>{cat.name}</h1>
            <p style={{ color: "var(--color-text-secondary)", fontSize: "0.9rem" }}>{ings.length} ingredients</p>
          </div>
        </div>
        <p style={{ color: "var(--color-text-secondary)", marginBottom: "2rem", lineHeight: 1.7 }}>
          Browse all {cat.name.toLowerCase()} converter pages. Each ingredient has its own dedicated page with accurate conversions, quick-reference tables, and baking tips.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "0.875rem" }}>
          {ings.map((ing) => {
            const val = convert(1, "cups", "grams", ing);
            return (
              <Link
                key={ing.slug}
                href={`/${cupsToGrams.slug}/${ing.slug}`}
                className="link-card-flat"
                style={{
                  padding: "1.25rem",
                  background: "white",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius)",
                  textDecoration: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.375rem",
                }}
              >
                <span style={{ fontWeight: 700, fontSize: "0.95rem" }}>{ing.name}</span>
                <span style={{ fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: 600 }}>
                  1 cup = {val}g
                </span>
                <span style={{ fontSize: "0.78rem", color: "var(--color-text-secondary)", lineHeight: 1.5 }}>
                  {ing.notes.substring(0, 55)}…
                </span>
              </Link>
            );
          })}
        </div>

        {/* Other categories */}
        <div style={{ marginTop: "3rem" }}>
          <h2 style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "1rem" }}>Browse Other Categories</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.625rem" }}>
            {categories.filter(c => c.slug !== category).map(c => (
              <Link key={c.slug} href={`/category/${c.slug}`} className="badge" style={{ textDecoration: "none", fontSize: "0.875rem", padding: "0.5rem 1rem" }}>
                {c.emoji} {c.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
