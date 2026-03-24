import type { Metadata } from "next";
import Link from "next/link";
import ConverterWidget from "@/components/ConverterWidget";
import { ingredients, getIngredientBySlug, categories } from "@/data/ingredients";
import { conversionTypes, getConversionBySlug } from "@/data/conversions";
import { convert } from "@/lib/convert";

export const metadata: Metadata = {
  title: "CookingConverter — The Most Accurate Cooking Unit Converter",
  description:
    "Convert cups to grams, tablespoons to ml, ounces to grams and more. Ingredient-specific conversions for perfect baking results. Free, instant, and 100% accurate.",
  alternates: { canonical: "https://cookingconverter.app" },
};

const flour = getIngredientBySlug("all-purpose-flour")!;
const cupsToGrams = getConversionBySlug("cups-to-grams")!;

const popularConversions = [
  { slug: "cups-to-grams/all-purpose-flour", label: "Cups to Grams — Flour", value: "1 cup = 125g" },
  { slug: "cups-to-grams/white-sugar",       label: "Cups to Grams — Sugar", value: "1 cup = 200g" },
  { slug: "cups-to-grams/butter",            label: "Cups to Grams — Butter", value: "1 cup = 227g" },
  { slug: "cups-to-grams/cocoa-powder",      label: "Cups to Grams — Cocoa", value: "1 cup = 85g" },
  { slug: "grams-to-cups/all-purpose-flour", label: "Grams to Cups — Flour", value: "100g = 0.8 cups" },
  { slug: "cups-to-grams/honey",             label: "Cups to Grams — Honey", value: "1 cup = 340g" },
  { slug: "tablespoons-to-grams/butter",     label: "Tbsp to Grams — Butter", value: "1 tbsp = 14.2g" },
  { slug: "cups-to-ml/milk",                 label: "Cups to ml — Milk", value: "1 cup = 237ml" },
  { slug: "cups-to-grams/almond-flour",      label: "Cups to Grams — Almond Flour", value: "1 cup = 96g" },
  { slug: "cups-to-grams/brown-sugar",       label: "Cups to Grams — Brown Sugar", value: "1 cup = 220g" },
  { slug: "ounces-to-grams/butter",          label: "Ounces to Grams — Butter", value: "1 oz = 28.35g" },
  { slug: "cups-to-grams/powdered-sugar",    label: "Cups to Grams — Icing Sugar", value: "1 cup = 120g" },
];

const categoryEmojis: Record<string, string> = {
  flours: "🌾", sugars: "🍯", fats: "🧈", liquids: "🥛", spices: "🧂", others: "🌽",
};

export default function HomePage() {
  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="hero-gradient" style={{ padding: "3.5rem 0 3rem", textAlign: "center" }}>
        <div className="container">
          <div className="badge" style={{ margin: "0 auto 1rem", display: "inline-flex" }}>
            🏆 Ingredient-Specific Accuracy
          </div>
          <h1 style={{
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 700,
            color: "var(--color-text)",
            marginBottom: "1rem",
          }}>
            The Most Accurate<br />
            <span style={{ color: "var(--color-primary)" }}>Cooking Unit Converter</span>
          </h1>
          <p style={{ fontSize: "1.1rem", color: "var(--color-text-secondary)", maxWidth: 520, margin: "0 auto 2.5rem", lineHeight: 1.7 }}>
            Unlike generic converters, we account for ingredient density. 1 cup of flour is <em>not</em> the same as 1 cup of sugar — and we get that right.
          </p>
          {/* Featured converter */}
          <ConverterWidget ingredient={flour} conversion={cupsToGrams} initialValue={1} />
          <p style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)", marginTop: "0.5rem" }}>
            ↑ Try it now — select any ingredient and conversion type above
          </p>
        </div>
      </section>

      {/* ===== POPULAR CONVERSIONS ===== */}
      <section style={{ padding: "3rem 0" }}>
        <div className="container">
          <h2 style={{ fontSize: "1.6rem", marginBottom: "0.5rem" }}>Popular Conversions</h2>
          <p style={{ color: "var(--color-text-secondary)", marginBottom: "1.75rem", fontSize: "0.95rem" }}>
            Most searched cooking unit conversions
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "0.75rem" }}>
            {popularConversions.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}`}
                className="link-card"
                style={{
                  display: "block",
                  padding: "1rem 1.25rem",
                  background: "white",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius)",
                  textDecoration: "none",
                }}
              >
                <div style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--color-text)", marginBottom: "0.25rem" }}>{item.label}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: 500 }}>{item.value}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BROWSE BY CATEGORY ===== */}
      <section style={{ padding: "3rem 0", background: "white" }}>
        <div className="container">
          <h2 style={{ fontSize: "1.6rem", marginBottom: "0.5rem" }}>Browse by Ingredient</h2>
          <p style={{ color: "var(--color-text-secondary)", marginBottom: "1.75rem", fontSize: "0.95rem" }}>
            Every ingredient has its own dedicated converter page
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="cat-card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "1.5rem 1rem",
                  background: "var(--color-bg)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius)",
                  textDecoration: "none",
                  textAlign: "center",
                }}
              >
                <span style={{ fontSize: "2rem" }}>{cat.emoji}</span>
                <span style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--color-text)" }}>{cat.name}</span>
                <span style={{ fontSize: "0.75rem", color: "var(--color-text-secondary)" }}>
                  {ingredients.filter(i => i.category === cat.slug).length} ingredients
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BROWSE BY CONVERSION TYPE ===== */}
      <section style={{ padding: "3rem 0" }}>
        <div className="container">
          <h2 style={{ fontSize: "1.6rem", marginBottom: "0.5rem" }}>Browse by Conversion Type</h2>
          <p style={{ color: "var(--color-text-secondary)", marginBottom: "1.75rem", fontSize: "0.95rem" }}>
            Choose your unit conversion
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "0.75rem" }}>
            {conversionTypes.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}`}
                className="link-card-flat"
                style={{
                  padding: "1rem 1.25rem",
                  background: "white",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius)",
                  textDecoration: "none",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--color-text)" }}>{c.label}</span>
                <span style={{ color: "var(--color-primary)", fontSize: "1rem" }}>→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY ACCURATE MEASUREMENTS ===== */}
      <section style={{ padding: "3rem 0", background: "white" }}>
        <div className="container">
          <div className="card" style={{ padding: "2rem" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Why Accurate Measurements Matter in Baking</h2>
            <div style={{ color: "var(--color-text-secondary)", lineHeight: 1.8, fontSize: "0.95rem" }}>
              <p style={{ marginBottom: "1rem" }}>
                Baking is chemistry. Unlike cooking, where you can taste and adjust on the fly, baked goods depend on precise ratios of ingredients reacting together. Too much flour makes cookies dry and crumbly. Too little makes cakes collapse. Even a small deviation can ruin a recipe you&apos;ve spent hours preparing.
              </p>
              <p style={{ marginBottom: "1rem" }}>
                The problem? Most recipes use volume measurements (cups, tablespoons, teaspoons), but ingredients have wildly different densities. One cup of all-purpose flour weighs 125 grams, while one cup of honey weighs 340 grams. A generic &ldquo;1 cup = X grams&rdquo; converter gets this wrong every time.
              </p>
              <p>
                CookingConverter solves this by storing the precise density of every ingredient, measured using standard culinary methods (spoon-and-level for flour, packed for brown sugar, etc.). Every conversion you see here has been verified against professional culinary references — so you can bake with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section style={{ padding: "3rem 0", textAlign: "center" }}>
        <div className="container">
          <h2 style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>Ready to bake with precision?</h2>
          <p style={{ color: "var(--color-text-secondary)", marginBottom: "1.5rem" }}>
            Browse all {ingredients.length} ingredient converters across {conversionTypes.length} conversion types.
          </p>
          <Link href="/cups-to-grams" className="btn-primary">
            Browse All Converters →
          </Link>
        </div>
      </section>

      {/* JSON-LD: WebSite Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "CookingConverter",
            url: "https://cookingconverter.app",
            potentialAction: {
              "@type": "SearchAction",
              target: "https://cookingconverter.app/cups-to-grams/{search_term_string}",
              "query-input": "required name=search_term_string",
            },
          }),
        }}
      />
    </div>
  );
}
