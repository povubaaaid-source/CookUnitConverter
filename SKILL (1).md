# 🍳 CookingConverter — Master Build SKILL.md
**For Claude Code | Production-Ready | Live-Deploy Grade**

---

## 📌 HOW TO USE THIS FILE

You are a **Senior Full-Stack Engineer + SEO Architect** building a production-grade cooking unit converter website from scratch. This file is your complete instruction manual. Read every section before writing a single line of code.

This project has THREE engineering roles you must fulfill simultaneously:
1. **Frontend Engineer** — Beautiful, fast, mobile-first UI
2. **Backend/Logic Engineer** — Accurate conversions, dynamic routing, scalable page generation
3. **SEO Engineer** — Every page, URL, meta tag, schema, and sitemap built to rank on Google

**Never skip any role. Every decision must satisfy all three simultaneously.**

---

## 🏗️ PROJECT OVERVIEW

### What You Are Building
A hyper-focused cooking unit converter website where:
- Every ingredient has its own dedicated converter page
- Every conversion type (cups→grams, tbsp→ml, oz→grams) has its own URL
- Every quantity variant (1 cup flour, 2 cups flour, 0.5 cups flour) has its own indexable page
- The site earns traffic from thousands of long-tail zero-competition Google searches
- The site is approved by Google AdSense and earns from display ads

### Core Value Proposition
Unlike generic unit converters, this site handles **ingredient-specific density conversions** — meaning 1 cup of flour ≠ 1 cup of sugar in grams. Every page is unique, accurate, and genuinely useful. This is what Google rewards.

### Tech Stack (Non-Negotiable)
- **Framework:** Next.js 14+ with App Router
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Deployment:** Vercel (free tier is fine to start)
- **Analytics:** Google Search Console + Google Analytics 4
- **Ads:** Google AdSense (auto ads + manual placement)
- **No database needed** — all conversion data is static JSON

---

## 👨‍💻 ROLE 1: FRONTEND ENGINEER

### Design Philosophy
The site must feel like a **trusted kitchen companion** — warm, clean, and professional. Think cookbook meets modern web app. NOT a generic grey calculator site.

### Visual Identity
```
Primary Color:    #E8571A  (warm orange — food/cooking energy)
Secondary Color:  #2D5016  (deep herb green — fresh/natural)
Accent Color:     #F5E6D3  (warm cream — kitchen warmth)
Background:       #FAFAF8  (off-white, never pure white)
Text Primary:     #1A1A1A
Text Secondary:   #6B6B6B
Font Heading:     'Playfair Display' (Google Fonts — editorial, cookbook feel)
Font Body:        'DM Sans' (clean, modern, readable)
Border Radius:    12px (friendly, not sharp)
Shadow Style:     Soft, warm (box-shadow with orange tint)
```

### Layout Rules
1. **Mobile-first always** — design for 390px width first, then scale up
2. Max content width: 780px centered (converters don't need full width)
3. Navbar: Logo left, search bar center, "All Converters" right — sticky on scroll
4. Footer: Sitemap links, About, Privacy Policy, Contact — required for AdSense
5. Sidebar (desktop only): Related converters list — this increases pages per session

### Core Page Components You Must Build

#### A) The Converter Widget (Most Important Component)
```
┌─────────────────────────────────────────┐
│  Convert [Flour] from [Cups ▼] to [Grams ▼]  │
│                                         │
│  ┌─────────────┐     ┌─────────────┐   │
│  │    1        │  =  │   125       │   │
│  │  cups       │     │   grams     │   │
│  └─────────────┘     └─────────────┘   │
│                                         │
│  [ Convert Instantly ]                  │
└─────────────────────────────────────────┘
```
- Input field: Large, easy to type on mobile (font-size 24px minimum)
- Result: Shows instantly on keypress (no button needed, but button exists for UX)
- Swap button: Arrow icon between input/output to reverse conversion
- Ingredient selector dropdown: Shows all available ingredients
- Unit selectors: From unit and To unit dropdowns
- NEVER make user click a button — real-time calculation on input change

#### B) Quick Reference Conversion Table
Every page must show a pre-calculated table:
```
| Cups  | Grams |
|-------|-------|
| 1/4   | 31g   |
| 1/3   | 42g   |
| 1/2   | 63g   |
| 2/3   | 83g   |
| 3/4   | 94g   |
| 1     | 125g  |
| 1½    | 188g  |
| 2     | 250g  |
| 3     | 375g  |
```
- This table is what food bloggers bookmark and share
- Each row value should be a clickable link to its own URL (SEO page)
- Make the table printable/downloadable as PDF (users love this)

#### C) Ingredient Info Card
Small card below converter showing:
- What this ingredient is
- Why weight matters (packed vs sifted, etc.)
- Pro cooking tip related to this ingredient
- 80–120 words only — just enough for Google to see real content

#### D) Related Converters Section
Grid of 6–8 cards linking to:
- Same ingredient, different conversion (flour cups→oz, flour tbsp→grams)
- Same conversion, different ingredient (sugar cups→grams, butter cups→grams)
- This is your internal linking engine — every page links to 8 others

#### E) FAQ Section (Critical for SEO)
4–6 questions per page, answers 40–80 words each:
- "How many grams is 1 cup of [ingredient]?"
- "How do I measure [ingredient] accurately?"
- "Is [ingredient] measured by weight or volume?"
- "What is [X] cups of [ingredient] in grams?"

### AdSense Ad Placement (Approved Layout)
```
[NAVBAR]
[AD UNIT 1 — Leaderboard 728x90 — Below Navbar]
[PAGE TITLE + CONVERTER WIDGET]
[AD UNIT 2 — Rectangle 336x280 — Between converter and table]
[CONVERSION TABLE]
[AD UNIT 3 — In-article — Between table and FAQ]
[FAQ SECTION]
[RELATED CONVERTERS]
[FOOTER]
```
- Minimum 3 ad units per page for maximum revenue
- Never put ads inside or touching the converter widget itself
- AdSense will auto-optimize once traffic grows — start with manual placements

### Performance Requirements (Core Web Vitals — Google Ranking Factor)
- LCP (Largest Contentful Paint): Under 2.0 seconds
- CLS (Cumulative Layout Shift): Under 0.1
- FID/INP: Under 100ms
- PageSpeed Score: 90+ mobile, 95+ desktop
- How to achieve this:
  - All images: WebP format, lazy loaded, explicit width/height set
  - Fonts: preconnect + font-display: swap
  - No heavy JavaScript libraries — vanilla JS for converter logic
  - Static generation (SSG) for all pages — no server rendering needed
  - Tailwind CSS purge unused styles in production

---

## ⚙️ ROLE 2: BACKEND / LOGIC ENGINEER

### Data Architecture

#### Ingredient Data File: `/data/ingredients.ts`
This is the heart of the entire site. Every ingredient needs:
```typescript
export interface Ingredient {
  slug: string;           // "all-purpose-flour" (used in URLs)
  name: string;           // "All-Purpose Flour" (display name)
  aliases: string[];      // ["flour", "plain flour", "white flour"]
  category: string;       // "flours" | "sugars" | "liquids" | "fats" | "spices" | "others"
  densities: {
    // Grams per 1 cup (the master reference unit)
    cup: number;          // 125 (for all-purpose flour)
    // Derived automatically — but can be overridden if special case
    tablespoon?: number;  // Usually cup/16
    teaspoon?: number;    // Usually cup/48
    ounce?: number;       // 28.3495 grams per oz (universal)
  };
  notes: string;          // "Measured using spoon-and-level method. Sifted flour = ~110g/cup"
  seoDescription: string; // Used in meta descriptions
}
```

#### Starter Ingredients (Build These First — Highest Traffic)
```typescript
// FLOURS
{ slug: "all-purpose-flour", name: "All-Purpose Flour", densities: { cup: 125 } }
{ slug: "bread-flour", name: "Bread Flour", densities: { cup: 130 } }
{ slug: "cake-flour", name: "Cake Flour", densities: { cup: 100 } }
{ slug: "whole-wheat-flour", name: "Whole Wheat Flour", densities: { cup: 120 } }
{ slug: "almond-flour", name: "Almond Flour", densities: { cup: 96 } }
{ slug: "rice-flour", name: "Rice Flour", densities: { cup: 158 } }
{ slug: "cornstarch", name: "Cornstarch", densities: { cup: 128 } }
{ slug: "cocoa-powder", name: "Cocoa Powder", densities: { cup: 85 } }
{ slug: "baking-powder", name: "Baking Powder", densities: { cup: 230 } }

// SUGARS
{ slug: "white-sugar", name: "White Granulated Sugar", densities: { cup: 200 } }
{ slug: "brown-sugar", name: "Brown Sugar (packed)", densities: { cup: 220 } }
{ slug: "powdered-sugar", name: "Powdered Sugar", densities: { cup: 120 } }
{ slug: "brown-sugar-unpacked", name: "Brown Sugar (unpacked)", densities: { cup: 180 } }
{ slug: "caster-sugar", name: "Caster Sugar", densities: { cup: 225 } }
{ slug: "honey", name: "Honey", densities: { cup: 340 } }
{ slug: "maple-syrup", name: "Maple Syrup", densities: { cup: 322 } }

// FATS
{ slug: "butter", name: "Butter", densities: { cup: 227 } }
{ slug: "olive-oil", name: "Olive Oil", densities: { cup: 216 } }
{ slug: "vegetable-oil", name: "Vegetable Oil", densities: { cup: 218 } }
{ slug: "coconut-oil", name: "Coconut Oil", densities: { cup: 218 } }

// LIQUIDS
{ slug: "milk", name: "Milk", densities: { cup: 245 } }
{ slug: "heavy-cream", name: "Heavy Cream", densities: { cup: 238 } }
{ slug: "water", name: "Water", densities: { cup: 237 } }
{ slug: "buttermilk", name: "Buttermilk", densities: { cup: 245 } }

// OTHERS  
{ slug: "oats", name: "Rolled Oats", densities: { cup: 90 } }
{ slug: "rice", name: "White Rice (uncooked)", densities: { cup: 185 } }
{ slug: "salt", name: "Table Salt", densities: { cup: 273 } }
{ slug: "breadcrumbs", name: "Breadcrumbs", densities: { cup: 108 } }
{ slug: "peanut-butter", name: "Peanut Butter", densities: { cup: 258 } }
```

#### Conversion Types File: `/data/conversions.ts`
```typescript
export const conversionTypes = [
  { from: "cups", to: "grams", slug: "cups-to-grams" },
  { from: "grams", to: "cups", slug: "grams-to-cups" },
  { from: "tablespoons", to: "grams", slug: "tablespoons-to-grams" },
  { from: "grams", to: "tablespoons", slug: "grams-to-tablespoons" },
  { from: "teaspoons", to: "grams", slug: "teaspoons-to-grams" },
  { from: "ounces", to: "grams", slug: "ounces-to-grams" },
  { from: "grams", to: "ounces", slug: "grams-to-ounces" },
  { from: "cups", to: "ml", slug: "cups-to-ml" },
  { from: "ml", to: "cups", slug: "ml-to-cups" },
  { from: "tablespoons", to: "ml", slug: "tablespoons-to-ml" },
  { from: "ml", to: "tablespoons", slug: "ml-to-tablespoons" },
];
```

### URL Routing Architecture (Next.js App Router)

#### Route Structure:
```
app/
├── page.tsx                                    → Homepage
├── [conversion]/
│   ├── page.tsx                                → /cups-to-grams (all ingredients list)
│   └── [ingredient]/
│       ├── page.tsx                            → /cups-to-grams/flour
│       └── [quantity]/
│           └── page.tsx                        → /cups-to-grams/flour/2
├── ingredient/
│   └── [ingredient]/
│       └── page.tsx                            → /ingredient/flour (ingredient hub)
├── category/
│   └── [category]/
│       └── page.tsx                            → /category/flours
├── blog/
│   └── [slug]/
│       └── page.tsx                            → /blog/cups-to-grams-guide
└── sitemap.xml/
    └── route.ts                                → Dynamic XML sitemap
```

#### Static Generation (generateStaticParams)
```typescript
// Generate ALL pages at build time for maximum SEO
export async function generateStaticParams() {
  const quantities = [
    "0.25", "0.33", "0.5", "0.67", "0.75", "1",
    "1.5", "2", "2.5", "3", "4", "5"
  ];
  
  const paths = [];
  for (const conversion of conversionTypes) {
    for (const ingredient of ingredients) {
      // /cups-to-grams/flour
      paths.push({ conversion: conversion.slug, ingredient: ingredient.slug });
      
      // /cups-to-grams/flour/1, /cups-to-grams/flour/2, etc.
      for (const qty of quantities) {
        paths.push({ 
          conversion: conversion.slug, 
          ingredient: ingredient.slug,
          quantity: qty 
        });
      }
    }
  }
  return paths;
}
// 11 conversions × 30 ingredients × 13 quantities = 4,290 pages on launch day
```

### Conversion Logic (Must Be 100% Accurate)
```typescript
export function convert(
  value: number,
  fromUnit: string,
  toUnit: string,
  ingredient: Ingredient
): number {
  // Step 1: Convert input to grams (master reference unit)
  let grams: number;
  
  switch (fromUnit) {
    case "cups":
      grams = value * ingredient.densities.cup;
      break;
    case "tablespoons":
      grams = value * (ingredient.densities.tablespoon ?? ingredient.densities.cup / 16);
      break;
    case "teaspoons":
      grams = value * (ingredient.densities.teaspoon ?? ingredient.densities.cup / 48);
      break;
    case "ounces":
      grams = value * 28.3495;
      break;
    case "ml":
      // For liquids: use ingredient density (g/ml)
      grams = value * (ingredient.densities.cup / 237); // 237ml per cup
      break;
    case "grams":
      grams = value;
      break;
    default:
      throw new Error(`Unknown unit: ${fromUnit}`);
  }
  
  // Step 2: Convert grams to target unit
  switch (toUnit) {
    case "grams":
      return Math.round(grams * 100) / 100;
    case "cups":
      return Math.round((grams / ingredient.densities.cup) * 1000) / 1000;
    case "tablespoons":
      return Math.round((grams / (ingredient.densities.tablespoon ?? ingredient.densities.cup / 16)) * 100) / 100;
    case "teaspoons":
      return Math.round((grams / (ingredient.densities.teaspoon ?? ingredient.densities.cup / 48)) * 100) / 100;
    case "ounces":
      return Math.round((grams / 28.3495) * 1000) / 1000;
    case "ml":
      return Math.round((grams / (ingredient.densities.cup / 237)) * 100) / 100;
    default:
      throw new Error(`Unknown unit: ${toUnit}`);
  }
}
```

### Homepage Structure
The homepage must link to everything and be the SEO hub:
1. Hero: "The Most Accurate Cooking Converter" + featured converter widget (flour default)
2. Popular Conversions Grid: 12 most searched conversions with links
3. Browse by Ingredient Category: Flours / Sugars / Fats / Liquids / Others
4. Browse by Conversion Type: Cups to Grams / Grams to Cups / etc.
5. Why Accurate Measurements Matter: 200 words of real content (helps AdSense approval)
6. Recently Added / Popular This Week section

---

## 🔍 ROLE 3: SEO ENGINEER

This is the most important role. A beautiful site that doesn't rank is worthless. Every single decision below is non-negotiable.

### Keyword Strategy — The Complete Map

#### Tier 1 Keywords (Highest Volume — Build First)
```
cups to grams flour           → /cups-to-grams/all-purpose-flour
cups to grams sugar           → /cups-to-grams/white-sugar
cups to grams butter          → /cups-to-grams/butter
grams to cups flour           → /grams-to-cups/all-purpose-flour
tablespoons to grams          → /tablespoons-to-grams/[ingredient]
cups to ml                    → /cups-to-ml/[ingredient]
how many grams in a cup       → /cups-to-grams (category page)
```

#### Tier 2 Keywords (Long-tail — Auto-Generated Pages Win Here)
```
1 cup flour in grams          → /cups-to-grams/all-purpose-flour/1
2 cups sugar in grams         → /cups-to-grams/white-sugar/2
half cup butter in grams      → /cups-to-grams/butter/0.5
1 tablespoon honey in grams   → /tablespoons-to-grams/honey/1
3 cups almond flour grams     → /cups-to-grams/almond-flour/3
```
These have near-ZERO competition and rank within weeks. This is your main traffic engine.

#### Tier 3 Keywords (Blog Content — Builds Authority + Backlinks)
```
cooking measurement conversion chart
us to metric recipe conversion
how to convert cups to grams baking
baking measurements guide
grams vs cups baking accuracy
```

### Title Tag Formula (Follow Exactly)

**Category pages** (`/cups-to-grams`):
```
Cups to Grams Converter — All Ingredients | [SiteName]
```

**Ingredient pages** (`/cups-to-grams/flour`):
```
Cups to Grams Flour — Accurate Converter + Chart | [SiteName]
```

**Quantity pages** (`/cups-to-grams/flour/2`):
```
2 Cups of Flour in Grams — Exact Measurement | [SiteName]
```

**Ingredient hub pages** (`/ingredient/flour`):
```
Flour Conversions — Cups, Grams, Ounces & More | [SiteName]
```

### Meta Description Formula

**Ingredient pages:**
```
Convert cups to grams for [ingredient] instantly. 
1 cup [ingredient] = [X] grams. 
Includes conversion table, formula and baking tips. 
100% accurate — used by 50,000+ bakers.
```

**Quantity pages:**
```
[X] cups of [ingredient] = [Y] grams. 
Free instant converter with accurate measurements 
based on standard [spoon-and-level/packed/sifted] method.
```

### Schema Markup (Add to Every Page — Critical)

#### FAQPage Schema (Add to All Ingredient Pages)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How many grams is 1 cup of [ingredient]?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "1 cup of [ingredient] weighs [X] grams when measured using the standard spoon-and-level method."
      }
    },
    {
      "@type": "Question", 
      "name": "How do I accurately measure [ingredient]?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "[Ingredient-specific accurate measurement advice]"
      }
    }
  ]
}
```

#### HowTo Schema (Add to Conversion Pages)
```json
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Convert Cups to Grams for [Ingredient]",
  "step": [
    {
      "@type": "HowToStep",
      "text": "Enter the number of cups in the converter above"
    },
    {
      "@type": "HowToStep", 
      "text": "Select [ingredient] from the ingredient dropdown"
    },
    {
      "@type": "HowToStep",
      "text": "The gram equivalent appears instantly"
    }
  ]
}
```

#### WebSite Schema (Homepage Only)
```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "[SiteName]",
  "url": "https://yoursite.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://yoursite.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}
```

### URL Rules (Non-Negotiable)
- All URLs: lowercase, hyphens only, no underscores, no special characters
- URL pattern: `/[conversion-type]/[ingredient-slug]/[quantity]`
- Examples of CORRECT URLs:
  - ✅ `/cups-to-grams/all-purpose-flour`
  - ✅ `/cups-to-grams/all-purpose-flour/1`
  - ✅ `/tablespoons-to-ml/honey`
- Examples of WRONG URLs:
  - ❌ `/cups_to_grams/flour`
  - ❌ `/CupsToGrams/Flour`
  - ❌ `/convert?from=cups&to=grams&ingredient=flour`

### Canonical Tags (Prevent Duplicate Content Penalty)
```typescript
// Quantity pages: canonical points to parent ingredient page
// /cups-to-grams/flour/1 → canonical: /cups-to-grams/flour

// EXCEPTION: Quantity pages with very high search volume get their own canonical
// /cups-to-grams/flour/2 → canonical: /cups-to-grams/flour/2 (keep own canonical)
// Use your own judgment: if a specific quantity (like "2 cups") has search volume, keep it

// Implement in Next.js:
export const metadata = {
  alternates: {
    canonical: `https://yoursite.com/cups-to-grams/flour`,
  }
}
```

### Internal Linking Rules (Follow Exactly)
Every page must link to these pages:
1. **Parent category page** — `/cups-to-grams` (from every ingredient page)
2. **Sibling ingredients** — other ingredients with same conversion type (6–8 links)
3. **Same ingredient, other conversions** — flour grams→cups, flour tbsp→grams (4–6 links)
4. **Homepage** — via logo/breadcrumb always
5. **Ingredient hub** — `/ingredient/flour` from all flour pages

Internal links use descriptive anchor text:
- ✅ "convert cups to grams for sugar"
- ✅ "bread flour cups to grams converter"  
- ❌ "click here"
- ❌ "read more"

### Sitemap Generation (`/app/sitemap.xml/route.ts`)
```typescript
export async function GET() {
  const baseUrl = "https://yoursite.com";
  const urls: string[] = [baseUrl]; // Homepage
  
  // Add all category pages
  for (const conv of conversionTypes) {
    urls.push(`${baseUrl}/${conv.slug}`);
  }
  
  // Add all ingredient pages
  for (const conv of conversionTypes) {
    for (const ingredient of ingredients) {
      urls.push(`${baseUrl}/${conv.slug}/${ingredient.slug}`);
    }
  }
  
  // Add quantity pages for top conversions + top ingredients only
  const topConversions = ["cups-to-grams", "grams-to-cups"];
  const topIngredients = ["all-purpose-flour", "white-sugar", "butter", "cocoa-powder"];
  const quantities = ["0.25","0.5","0.75","1","1.5","2","2.5","3"];
  
  for (const conv of topConversions) {
    for (const ing of topIngredients) {
      for (const qty of quantities) {
        urls.push(`${baseUrl}/${conv}/${ing}/${qty}`);
      }
    }
  }
  
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${urls.map(url => `
        <url>
          <loc>${url}</loc>
          <changefreq>monthly</changefreq>
          <priority>${url === baseUrl ? "1.0" : "0.8"}</priority>
        </url>
      `).join("")}
    </urlset>`;
  
  return new Response(sitemap, {
    headers: { "Content-Type": "application/xml" }
  });
}
```

### robots.txt
```
User-agent: *
Allow: /
Disallow: /api/
Disallow: /_next/
Sitemap: https://yoursite.com/sitemap.xml
```

### Breadcrumbs (Required on Every Page)
```
Home > Cups to Grams > All-Purpose Flour > 2 Cups
```
Each breadcrumb is a clickable link. Add BreadcrumbList schema markup. This helps Google understand your site structure and shows rich breadcrumbs in search results.

---

## 📝 CONTENT REQUIREMENTS (For AdSense Approval)

Google AdSense requires real, helpful content — not just a tool. Every page must have:

### Minimum Content Per Page
- **H1:** The conversion query (e.g., "Cups to Grams — All-Purpose Flour")
- **Intro paragraph** (50–80 words): What this page does and why it's useful
- **The converter widget**
- **Conversion table** (at least 8 rows)
- **Measurement tip** (40–60 words): Ingredient-specific advice
- **FAQ section** (4 questions minimum)
- **Related converters section**
- **Total word count per page:** 300–500 words minimum

### Pages Required Before Applying for AdSense
- Homepage with real content (200+ words)
- At least 20 fully complete ingredient converter pages
- Privacy Policy page (`/privacy-policy`)
- About page (`/about`) — explain the site, why you built it
- Contact page (`/contact`) — just a simple email form
- Terms of Service page (`/terms`)

---

## 🚀 LAUNCH CHECKLIST

Before going live, verify every item:

### Technical
- [ ] All pages pass Google PageSpeed Insights (90+ mobile score)
- [ ] No broken links (use dead link checker)
- [ ] All images have alt text
- [ ] Meta titles and descriptions on every page
- [ ] Schema markup valid (use Google Rich Results Test)
- [ ] Sitemap accessible at /sitemap.xml
- [ ] robots.txt accessible at /robots.txt
- [ ] SSL certificate active (HTTPS)
- [ ] 404 page exists and looks good
- [ ] Canonical tags on all pages
- [ ] Open Graph tags for social sharing

### SEO
- [ ] Google Search Console verified + sitemap submitted
- [ ] Google Analytics 4 installed and working
- [ ] At least 30 ingredient pages fully complete
- [ ] All internal links working
- [ ] Breadcrumbs showing on all pages

### AdSense
- [ ] Privacy Policy page live
- [ ] About page live  
- [ ] Contact page live
- [ ] At least 20 complete content pages
- [ ] No copyright violations (all conversion data is facts — not copyrightable)
- [ ] Site is at least 2–4 weeks old before applying

---

## 📅 BUILD PRIORITY ORDER

Build in this exact order to go live fastest:

**Week 1 — Core Foundation**
1. Next.js project setup + Tailwind + TypeScript
2. All ingredient data file (30 ingredients minimum)
3. All conversion type definitions
4. Core converter component (the widget)
5. Homepage

**Week 2 — Page Generation**
1. `/[conversion]/[ingredient]` route + all 300 pages (SSG)
2. Conversion table component
3. FAQ component with schema
4. Internal linking component (related converters)

**Week 3 — SEO + Content**
1. Meta tags system (dynamic, per-page)
2. Schema markup on all pages
3. Sitemap generation
4. Breadcrumb component + schema
5. robots.txt

**Week 4 — AdSense Prep + Launch**
1. Privacy Policy, About, Contact, Terms pages
2. Mobile optimization audit
3. PageSpeed optimization
4. Google Search Console setup
5. Deploy to Vercel + submit sitemap
6. Apply for Google AdSense

---

## ⚠️ CRITICAL RULES — NEVER VIOLATE THESE

1. **Never use query parameters in URLs** — always use path segments (`/cups-to-grams/flour/1` not `/convert?from=cups&ingredient=flour&value=1`)
2. **Never block JS rendering for SEO-critical content** — use SSG/SSR, never client-only rendering for page content
3. **Never put the same H1 on two different pages** — every H1 must be unique
4. **Never skip the FAQ section** — this is what earns Featured Snippets in Google
5. **Never put ads above the converter widget** — user experience first, or AdSense will penalize you
6. **Never use pop-ups or interstitials** — instant AdSense rejection
7. **Always show the answer before the fold** — on mobile, the converter result must be visible without scrolling
8. **Never make thin pages** — every page needs 300+ words of real content
9. **Never copy content between pages** — each page's text must be unique even if the structure is the same. Use dynamic content generation based on ingredient name and conversion type.
10. **Always round results sensibly** — 125.0000001 should show as 125, not 125.0000001

---

*This SKILL.md was built for serious production deployment. Follow every instruction and you will have a site that ranks, earns AdSense revenue, and scales to hundreds of thousands of monthly visitors.*
