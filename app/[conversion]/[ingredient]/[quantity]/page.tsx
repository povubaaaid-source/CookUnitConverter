import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import ConverterWidget from "@/components/ConverterWidget";
import ConversionTable from "@/components/ConversionTable";
import FAQ from "@/components/FAQ";
import RelatedConverters from "@/components/RelatedConverters";
import { conversionTypes, getConversionBySlug, quantities } from "@/data/conversions";
import { ingredients, getIngredientBySlug } from "@/data/ingredients";
import { convert } from "@/lib/convert";

interface Props { params: Promise<{ conversion: string; ingredient: string; quantity: string }> }

export async function generateStaticParams() {
  const paths: { conversion: string; ingredient: string; quantity: string }[] = [];
  for (const conv of conversionTypes) {
    for (const ing of ingredients) {
      for (const qty of quantities) {
        paths.push({ conversion: conv.slug, ingredient: ing.slug, quantity: qty.value });
      }
    }
  }
  return paths;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { conversion: convSlug, ingredient: ingSlug, quantity: qtyStr } = await params;
  const conv = getConversionBySlug(convSlug);
  const ing = getIngredientBySlug(ingSlug);
  if (!conv || !ing) return {};

  const qty = parseFloat(qtyStr);
  const result = convert(qty, conv.from, conv.to, ing);
  const qtyLabel = quantities.find(q => q.value === qtyStr)?.label ?? qtyStr;

  return {
    title: `${qtyLabel} ${capitalize(conv.fromLabel)} of ${ing.name} in ${capitalize(conv.toLabel)} — Exact Measurement`,
    description: `${qtyLabel} ${conv.fromLabel} of ${ing.name} = ${result} ${conv.toLabel}. Free instant converter with accurate measurements based on the standard ${ing.measurementMethod} method.`,
    alternates: {
      canonical: qty === 1
        ? `https://cookingconverter.app/${conv.slug}/${ing.slug}`
        : `https://cookingconverter.app/${conv.slug}/${ing.slug}/${qtyStr}`,
    },
  };
}

export default async function QuantityPage({ params }: Props) {
  const { conversion: convSlug, ingredient: ingSlug, quantity: qtyStr } = await params;
  const conv = getConversionBySlug(convSlug);
  const ing = getIngredientBySlug(ingSlug);
  if (!conv || !ing) notFound();

  const qty = parseFloat(qtyStr);
  if (isNaN(qty) || qty < 0) notFound();

  const result = convert(qty, conv.from, conv.to, ing);
  const qtyLabel = quantities.find(q => q.value === qtyStr)?.label ?? qtyStr;

  const faqItems = [
    {
      question: `How many ${conv.toLabel} is ${qtyLabel} ${qty === 1 ? conv.fromLabel.replace(/s$/,"") : conv.fromLabel} of ${ing.name}?`,
      answer: `${qtyLabel} ${conv.fromLabel} of ${ing.name} = ${result} ${conv.toLabel} using the standard ${ing.measurementMethod} method. ${ing.name} has a density of ${ing.densities.cup} grams per cup.`,
    },
    {
      question: `What is the best way to measure ${qtyLabel} ${conv.fromLabel} of ${ing.name}?`,
      answer: `Use the ${ing.measurementMethod} method: ${ing.tip} For precision, weigh ${result} ${conv.toLabel} on a kitchen scale instead.`,
    },
    {
      question: `Can I use this measurement for any recipe?`,
      answer: `Yes — ${result} ${conv.toLabel} of ${ing.name} is an accurate conversion for ${qtyLabel} ${conv.fromLabel} using verified culinary density data. However, factors like humidity, storage, and sifting can have minor effects on the actual weight.`,
    },
  ];

  return (
    <div style={{ padding: "2rem 0 3rem" }}>
      <div className="container">
        <Breadcrumb crumbs={[
          { label: "Home", href: "/" },
          { label: conv.label, href: `/${conv.slug}` },
          { label: ing.name, href: `/${conv.slug}/${ing.slug}` },
          { label: qtyLabel },
        ]} />

        {/* Big answer — above fold */}
        <div style={{
          background: "linear-gradient(135deg,#fff8f4,#fef0e6)",
          border: "2px solid var(--color-primary)",
          borderRadius: "var(--radius)",
          padding: "1.75rem",
          marginBottom: "1.5rem",
          textAlign: "center",
        }}>
          <p style={{ fontSize: "0.9rem", color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
            {qtyLabel} {conv.fromLabel} of {ing.name} equals
          </p>
          <div style={{ fontSize: "clamp(2rem,6vw,3.5rem)", fontWeight: 700, color: "var(--color-primary)", lineHeight: 1 }}>
            {result} <span style={{ fontSize: "1.5rem" }}>{conv.toLabel}</span>
          </div>
          <p style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)", marginTop: "0.625rem" }}>
            Based on {ing.measurementMethod} method · {ing.densities.cup}g per cup
          </p>
        </div>

        <h1 style={{ fontSize: "clamp(1.4rem,4vw,2rem)", marginBottom: "0.75rem" }}>
          {qtyLabel} {capitalize(conv.fromLabel)} of {ing.name} in {capitalize(conv.toLabel)}
        </h1>
        <p style={{ color: "var(--color-text-secondary)", marginBottom: "1.5rem", lineHeight: 1.7, fontSize: "0.95rem" }}>
          {qtyLabel} {conv.fromLabel} of {ing.name} is exactly <strong>{result} {conv.toLabel}</strong>.
          Use the converter below to calculate any other quantity, or see the full reference table.
        </p>

        <ConverterWidget ingredient={ing} conversion={conv} initialValue={qty} />
        <ConversionTable ingredient={ing} conversion={conv} />
        <FAQ items={faqItems} />
        <RelatedConverters currentIngredient={ing} currentConversion={conv} />

        {/* Parent link */}
        <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
          <Link href={`/${conv.slug}/${ing.slug}`} className="btn-secondary">
            ← Full {ing.name} {conv.label} Converter
          </Link>
        </div>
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
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cookingconverter.app" },
          { "@type": "ListItem", position: 2, name: conv.label, item: `https://cookingconverter.app/${conv.slug}` },
          { "@type": "ListItem", position: 3, name: ing.name, item: `https://cookingconverter.app/${conv.slug}/${ing.slug}` },
          { "@type": "ListItem", position: 4, name: qtyLabel, item: `https://cookingconverter.app/${conv.slug}/${ing.slug}/${qtyStr}` },
        ],
      }) }} />
    </div>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
