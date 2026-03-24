"use client";

import { useState, useEffect, useRef } from "react";
import { Ingredient, ingredients } from "@/data/ingredients";
import { conversionTypes, ConversionType } from "@/data/conversions";
import { convert } from "@/lib/convert";
import { useRouter } from "next/navigation";

interface Props {
  ingredient: Ingredient;
  conversion: ConversionType;
  initialValue?: number;
}

export default function ConverterWidget({ ingredient, conversion, initialValue = 1 }: Props) {
  const [value, setValue] = useState(initialValue.toString());
  const [result, setResult] = useState(0);
  const [selectedIngredient, setSelectedIngredient] = useState(ingredient.slug);
  const [selectedConversion, setSelectedConversion] = useState(conversion.slug);
  const [flash, setFlash] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const parsed = parseFloat(value);
    if (!isNaN(parsed) && parsed >= 0) {
      const currentConversion = conversionTypes.find(c => c.slug === selectedConversion)!;
      const currentIngredient = ingredients.find(i => i.slug === selectedIngredient)!;
      const r = convert(parsed, currentConversion.from, currentConversion.to, currentIngredient);
      setResult(r);
      setFlash(true);
      setTimeout(() => setFlash(false), 400);
    }
  }, [value, selectedIngredient, selectedConversion]);

  const handleSwap = () => {
    const current = conversionTypes.find(c => c.slug === selectedConversion)!;
    const swapped = conversionTypes.find(
      c => c.from === current.to && c.to === current.from
    );
    if (swapped) {
      const newValue = result > 0 ? result.toString() : value;
      setValue(newValue);
      setSelectedConversion(swapped.slug);
    }
  };

  const handleNavigate = () => {
    router.push(`/${selectedConversion}/${selectedIngredient}`);
  };

  const currentConversion = conversionTypes.find(c => c.slug === selectedConversion) || conversion;

  const formatResult = (val: number) => {
    if (val === 0) return "0";
    if (Number.isInteger(val)) return val.toString();
    return val.toString();
  };

  return (
    <div className="card" style={{ padding: "1.75rem", marginBottom: "1.5rem" }}>
      {/* Ingredient + Conversion selectors */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
        <div>
          <label style={{ display: "block", fontWeight: 600, fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
            Ingredient
          </label>
          <select
            id="ingredient-select"
            className="select-field"
            value={selectedIngredient}
            onChange={(e) => setSelectedIngredient(e.target.value)}
          >
            {ingredients.map((i) => (
              <option key={i.slug} value={i.slug}>{i.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ display: "block", fontWeight: 600, fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
            Convert
          </label>
          <select
            id="conversion-select"
            className="select-field"
            value={selectedConversion}
            onChange={(e) => setSelectedConversion(e.target.value)}
          >
            {conversionTypes.map((c) => (
              <option key={c.slug} value={c.slug}>{c.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* I/O Fields */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
        {/* Input */}
        <div style={{ flex: 1, minWidth: 120 }}>
          <label style={{ display: "block", fontWeight: 600, fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
            {currentConversion.fromLabel}
          </label>
          <input
            id="converter-input"
            type="number"
            min="0"
            step="0.25"
            className="input-field"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="1"
          />
        </div>

        {/* Swap button */}
        <button
          id="swap-button"
          onClick={handleSwap}
          title="Swap units"
          style={{
            marginTop: "1.5rem",
            width: 44,
            height: 44,
            border: "2px solid var(--color-border)",
            borderRadius: "50%",
            background: "white",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            transition: "all 0.2s",
            color: "var(--color-primary)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = "var(--color-primary)";
            (e.currentTarget as HTMLElement).style.color = "white";
            (e.currentTarget as HTMLElement).style.borderColor = "var(--color-primary)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = "white";
            (e.currentTarget as HTMLElement).style.color = "var(--color-primary)";
            (e.currentTarget as HTMLElement).style.borderColor = "var(--color-border)";
          }}
        >
          ⇄
        </button>

        {/* Result */}
        <div style={{ flex: 1, minWidth: 120 }}>
          <label style={{ display: "block", fontWeight: 600, fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
            {currentConversion.toLabel}
          </label>
          <div
            ref={resultRef}
            id="converter-result"
            className={flash ? "result-flash" : ""}
            style={{
              background: "linear-gradient(135deg, #fff8f4, #fef0e6)",
              border: "2px solid var(--color-primary)",
              borderRadius: "var(--radius)",
              padding: "1rem 1.25rem",
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "var(--color-primary-dark)",
              minHeight: 62,
              display: "flex",
              alignItems: "center",
              transition: "all 0.2s",
            }}
          >
            {formatResult(result)}
            <span style={{ fontSize: "0.9rem", marginLeft: "0.5rem", fontWeight: 500, color: "var(--color-text-secondary)" }}>
              {currentConversion.toLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Navigate button */}
      {(selectedIngredient !== ingredient.slug || selectedConversion !== conversion.slug) && (
        <button
          onClick={handleNavigate}
          className="btn-primary"
          style={{ marginTop: "1.25rem", width: "100%" }}
        >
          View Full Conversion Page →
        </button>
      )}

      {/* Measurement note */}
      <p style={{ marginTop: "1rem", fontSize: "0.8rem", color: "var(--color-text-secondary)", textAlign: "center" }}>
        📏 Measured using <strong>{ingredient.measurementMethod}</strong> method
      </p>
    </div>
  );
}
