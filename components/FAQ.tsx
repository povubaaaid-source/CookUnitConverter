"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

interface Props {
  items: FAQItem[];
}

export default function FAQ({ items }: Props) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="card" style={{ marginBottom: "1.5rem" }}>
      <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid var(--color-border)" }}>
        <h2 style={{ fontSize: "1.1rem", fontWeight: 700 }}>
          Frequently Asked Questions
        </h2>
      </div>
      <div style={{ padding: "0 1.5rem" }}>
        {items.map((item, i) => (
          <div className="faq-item" key={i}>
            <button
              id={`faq-${i}`}
              className="faq-question"
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
            >
              <span>{item.question}</span>
              <span style={{
                transform: open === i ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.2s ease",
                color: "var(--color-primary)",
                flexShrink: 0,
              }}>▼</span>
            </button>
            {open === i && (
              <div className="faq-answer animate-fadeInUp">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
