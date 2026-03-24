import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import ConverterWidget from "@/components/ConverterWidget";
import ConversionTable from "@/components/ConversionTable";
import FAQ from "@/components/FAQ";
import RelatedConverters from "@/components/RelatedConverters";
import { conversionTypes, getConversionBySlug } from "@/data/conversions";
import { ingredients, getIngredientBySlug } from "@/data/ingredients";
import { convert } from "@/lib/convert";

interface Props { params: Promise<{ conversion: string; ingredient: string }> }

export async function generateStaticParams() {
  const paths: { conversion: string; ingredient: string }[] = [];
  for (const conv of conversionTypes) {
    for (const ing of ingredients) {
      paths.push({ conversion: conv.slug, ingredient: ing.slug });
    }
  }
  return paths;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { conversion: convSlug, ingredient: ingSlug } = await params;
  const conv = getConversionBySlug(convSlug);
  const ing = getIngredientBySlug(ingSlug);
  if (!conv || !ing) return {};
  const oneUnit = convert(1, conv.from, conv.to, ing);
  return {
    title: `${conv.label} — ${ing.name} | Accurate Converter + Chart`,
    description: `Convert ${conv.fromLabel} to ${conv.toLabel} for ${ing.name} instantly. 1 ${conv.fromLabel} of ${ing.name} = ${oneUnit} ${conv.toLabel}. Includes conversion table, formula, and baking tips. 100% accurate.`,
    alternates: { canonical: `https://cookingconverter.app/${conv.slug}/${ing.slug}` },
    openGraph: {
      title: `${ing.name} ${conv.label} Converter`,
      description: `1 ${conv.fromLabel} of ${ing.name} = ${oneUnit} ${conv.toLabel}. Free accurate converter used by 50,000+ bakers.`,
    },
  };
}

export default async function IngredientPage({ params }: Props) {
  const { conversion: convSlug, ingredient: ingSlug } = await params;
  const conv = getConversionBySlug(convSlug);
  const ing = getIngredientBySlug(ingSlug);
  if (!conv || !ing) notFound();

  const oneUnit = convert(1, conv.from, conv.to, ing);

  const faqItems = [
    {
      question: `How many ${conv.toLabel} is 1 ${conv.fromLabel.replace(/s$/, "")} of ${ing.name}?`,
      answer: `1 ${conv.fromLabel.replace(/s$/, "")} of ${ing.name} weighs ${oneUnit} ${conv.toLabel} when measured using the standard ${ing.measurementMethod} method. This is based on a density of ${ing.densities.cup}g per cup.`,
    },
    {
      question: `How do I accurately measure ${ing.name}?`,
      answer: `For best results, measure ${ing.name} using the ${ing.measurementMethod} method. ${ing.tip}`,
    },
    {
      question: `What is the formula for converting ${conv.fromLabel} to ${conv.toLabel} for ${ing.name}?`,
      answer: `Multiply the number of ${conv.fromLabel} by ${ing.densities.cup} (${ing.name}'s density in grams per cup). For example: 2 ${conv.fromLabel} × ${ing.densities.cup} = ${convert(2, conv.from, conv.to, ing)} ${conv.toLabel}.`,
    },
    {
      question: `Is ${ing.name} measured by weight or volume?`,
      answer: `${ing.name} can be measured either way, but weight (grams) is always more accurate for baking. The ${ing.measurementMethod} method is standard for volume measurements. ${ing.notes}`,
    },
    {
      question: `Why is accurate measurement of ${ing.name} important?`,
      answer: `${ing.description} Even small variations in amount can significantly affect your final result, which is why converting to grams using a kitchen scale is always recommended for precise baking.`,
    },
  ];

  return (
    <div style={{ padding: "2rem 0 3rem" }}>
      <div className="container">
        <Breadcrumb crumbs={[
          { label: "Home", href: "/" },
          { label: conv.label, href: `/${conv.slug}` },
          { label: ing.name },
        ]} />

        <div className="badge" style={{ marginBottom: "0.75rem" }}>
          🎯 Ingredient-Specific Accuracy
        </div>

        <h1 style={{ fontSize: "clamp(1.6rem,4vw,2.25rem)", marginBottom: "0.75rem" }}>
          {conv.label} — {ing.name}
        </h1>
        <p style={{ color: "var(--color-text-secondary)", marginBottom: "1.5rem", lineHeight: 1.7, fontSize: "0.95rem" }}>
          Convert {conv.fromLabel} to {conv.toLabel} for {ing.name} instantly.{" "}
          <strong>1 {conv.fromLabel.replace(/s$/,"")} of {ing.name} = {oneUnit} {conv.toLabel}.</strong>{" "}
          Includes a quick-reference table and baking tips. Results use the {ing.measurementMethod} method.
        </p>

        {/* ===== CONVERTER WIDGET ===== */}
        <ConverterWidget ingredient={ing} conversion={conv} initialValue={1} />

        {/* ===== INGREDIENT INFO CARD ===== */}
        <div className="card" style={{ padding: "1.5rem", marginBottom: "1.5rem", background: "linear-gradient(135deg,#fff8f4,#fef0e6)", border: "1px solid #f5d9c5" }}>
          <h2 style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "0.75rem" }}>
            About {ing.name}
          </h2>
          <p style={{ fontSize: "0.9rem", color: "var(--color-text-secondary)", lineHeight: 1.75, marginBottom: "0.75rem" }}>
            {ing.description}
          </p>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem", background: "white", borderRadius: 8, padding: "0.875rem" }}>
            <span style={{ fontSize: "1.25rem", flexShrink: 0 }}>💡</span>
            <p style={{ fontSize: "0.875rem", color: "var(--color-text-secondary)", lineHeight: 1.65, margin: 0 }}>
              <strong>Pro tip:</strong> {ing.tip}
            </p>
          </div>
        </div>

        {/* ===== CONVERSION TABLE ===== */}
        <ConversionTable ingredient={ing} conversion={conv} />

        {/* ===== FAQ ===== */}
        <FAQ items={faqItems} />

        {/* ===== RELATED ===== */}
        <RelatedConverters currentIngredient={ing} currentConversion={conv} />
      </div>

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map(f => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: `How to Convert ${conv.label} for ${ing.name}`,
        step: [
          { "@type": "HowToStep", text: `Enter the number of ${conv.fromLabel} in the converter above` },
          { "@type": "HowToStep", text: `Confirm that ${ing.name} is selected as the ingredient` },
          { "@type": "HowToStep", text: `The ${conv.toLabel} equivalent appears instantly in the result field` },
        ],
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cookingconverter.app" },
          { "@type": "ListItem", position: 2, name: conv.label, item: `https://cookingconverter.app/${conv.slug}` },
          { "@type": "ListItem", position: 3, name: ing.name, item: `https://cookingconverter.app/${conv.slug}/${ing.slug}` },
        ],
      }) }} />
    </div>
  );
}
