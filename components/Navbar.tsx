"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ingredients } from "@/data/ingredients";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<typeof ingredients>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (q: string) => {
    setQuery(q);
    if (q.trim().length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    const results = ingredients.filter(
      (i) =>
        i.name.toLowerCase().includes(q.toLowerCase()) ||
        i.aliases.some((a) => a.toLowerCase().includes(q.toLowerCase()))
    ).slice(0, 6);
    setSuggestions(results);
    setShowSuggestions(true);
  };

  const handleSelect = (slug: string) => {
    setQuery("");
    setShowSuggestions(false);
    router.push(`/cups-to-grams/${slug}`);
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: scrolled ? "rgba(250,250,248,0.95)" : "#FAFAF8",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: `1px solid ${scrolled ? "var(--color-border)" : "transparent"}`,
        transition: "all 0.3s ease",
        boxShadow: scrolled ? "var(--shadow-soft)" : "none",
      }}
    >
      <div className="container-wide" style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "0.875rem 1.5rem" }}>
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0, textDecoration: "none" }}>
          <span style={{ fontSize: "1.5rem" }}>🍳</span>
          <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.15rem", color: "var(--color-primary)" }}>
            CookingConverter
          </span>
        </Link>

        {/* Search bar */}
        <div style={{ flex: 1, maxWidth: 420, margin: "0 auto", position: "relative" }}>
          <div style={{ position: "relative" }}>
            <svg style={{ position: "absolute", left: "0.9rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-secondary)" }} width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              id="navbar-search"
              type="text"
              placeholder="Search ingredient..."
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
              onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
              style={{
                width: "100%",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.9rem",
                padding: "0.625rem 1rem 0.625rem 2.5rem",
                border: "2px solid var(--color-border)",
                borderRadius: "999px",
                background: "var(--color-surface)",
                outline: "none",
                transition: "border-color 0.2s",
              }}
            />
          </div>
          {showSuggestions && suggestions.length > 0 && (
            <div style={{
              position: "absolute",
              top: "calc(100% + 6px)",
              left: 0,
              right: 0,
              background: "white",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius)",
              boxShadow: "var(--shadow-warm)",
              zIndex: 50,
              overflow: "hidden",
            }}>
              {suggestions.map((s) => (
                <button
                  key={s.slug}
                  onMouseDown={() => handleSelect(s.slug)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    width: "100%",
                    padding: "0.75rem 1rem",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.9rem",
                    color: "var(--color-text)",
                    borderBottom: "1px solid var(--color-border)",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#fef8f4")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
                >
                  <span style={{ fontSize: "1rem" }}>🔍</span>
                  <span>{s.name}</span>
                  <span style={{ marginLeft: "auto", fontSize: "0.75rem", color: "var(--color-text-secondary)", textTransform: "capitalize" }}>{s.category}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Nav link */}
        <Link
          href="/cups-to-grams"
          className="link-border"
          style={{
            flexShrink: 0,
            fontWeight: 600,
            fontSize: "0.875rem",
            color: "var(--color-text)",
            padding: "0.5rem 1.25rem",
            borderRadius: "999px",
            whiteSpace: "nowrap",
          }}
        >
          All Converters
        </Link>
      </div>
    </header>
  );
}
