import Link from "next/link";
import { Ingredient, ingredients } from "@/data/ingredients";
import { ConversionType, conversionTypes } from "@/data/conversions";
import { convert } from "@/lib/convert";

interface Props {
  currentIngredient: Ingredient;
  currentConversion: ConversionType;
}

export default function RelatedConverters({ currentIngredient, currentConversion }: Props) {
  // Same ingredient, different conversions (up to 4)
  const sameIngredientOtherConversions = conversionTypes
    .filter((c) => c.slug !== currentConversion.slug)
    .slice(0, 4)
    .map((c) => ({
      href: `/${c.slug}/${currentIngredient.slug}`,
      label: `${currentIngredient.name} — ${c.label}`,
      value: `1 ${c.fromLabel} = ${convert(1, c.from, c.to, currentIngredient)} ${c.toLabel}`,
      emoji: "🔄",
    }));

  // Same conversion, different ingredients (up to 4)
  const sameConversionOtherIngredients = ingredients
    .filter((i) => i.slug !== currentIngredient.slug && i.category === currentIngredient.category)
    .slice(0, 4)
    .map((i) => ({
      href: `/${currentConversion.slug}/${i.slug}`,
      label: `${i.name} — ${currentConversion.label}`,
      value: `1 cup = ${convert(1, currentConversion.from, currentConversion.to, i)} ${currentConversion.toLabel}`,
      emoji: "🥘",
    }));

  const all = [...sameIngredientOtherConversions, ...sameConversionOtherIngredients].slice(0, 8);

  if (all.length === 0) return null;

  return (
    <div className="card" style={{ marginBottom: "1.5rem" }}>
      <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid var(--color-border)" }}>
        <h2 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.1rem", fontWeight: 700 }}>
          Related Converters
        </h2>
      </div>
      <div style={{ padding: "1rem", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "0.75rem" }}>
        {all.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="link-card-flat"
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "0.75rem",
              padding: "0.875rem 1rem",
              borderRadius: 10,
              border: "1px solid var(--color-border)",
              background: "var(--color-bg)",
              textDecoration: "none",
            }}
          >
            <span style={{ fontSize: "1.25rem", flexShrink: 0 }}>{item.emoji}</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--color-text)", lineHeight: 1.3, marginBottom: "0.25rem" }}>{item.label}</div>
              <div style={{ fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: 500 }}>{item.value}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
