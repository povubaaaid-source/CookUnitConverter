import Link from "next/link";
import { Ingredient } from "@/data/ingredients";
import { ConversionType, tableQuantities } from "@/data/conversions";
import { convert } from "@/lib/convert";

interface Props {
  ingredient: Ingredient;
  conversion: ConversionType;
}

export default function ConversionTable({ ingredient, conversion }: Props) {
  const rows = tableQuantities.map((q) => ({
    from: q.label,
    fromValue: q.value,
    to: convert(q.value, conversion.from, conversion.to, ingredient),
  }));

  return (
    <div className="card" style={{ overflow: "hidden", marginBottom: "1.5rem" }}>
      <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid var(--color-border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.1rem", fontWeight: 700 }}>
          Quick Reference Table
        </h2>
        <span className="badge">📊 {conversion.fromLabel} → {conversion.toLabel}</span>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table className="conversion-table">
          <thead>
            <tr>
              <th>{capitalize(conversion.fromLabel)}</th>
              <th>{capitalize(conversion.toLabel)} ({ingredient.name})</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.fromValue}>
                <td>
                  <Link href={`/${conversion.slug}/${ingredient.slug}/${row.fromValue}`}>
                    {row.from} {conversion.fromLabel}
                  </Link>
                </td>
                <td style={{ fontWeight: 600, color: "var(--color-primary-dark)" }}>
                  {row.to} {conversion.toLabel}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
