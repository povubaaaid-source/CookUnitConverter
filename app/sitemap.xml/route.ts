import { conversionTypes } from "@/data/conversions";
import { ingredients } from "@/data/ingredients";

export async function GET() {
  const baseUrl = "https://cookingconverter.app";
  const urls: { url: string; priority: string }[] = [];

  // Homepage
  urls.push({ url: baseUrl, priority: "1.0" });

  // Category pages
  for (const conv of conversionTypes) {
    urls.push({ url: `${baseUrl}/${conv.slug}`, priority: "0.9" });
  }

  // Ingredient pages
  for (const conv of conversionTypes) {
    for (const ing of ingredients) {
      urls.push({ url: `${baseUrl}/${conv.slug}/${ing.slug}`, priority: "0.8" });
    }
  }

  // Quantity pages (top 2 conversions × all ingredients × key quantities)
  const topConversions = ["cups-to-grams", "grams-to-cups"];
  const keyQuantities = ["0.25", "0.5", "0.75", "1", "1.5", "2", "2.5", "3"];
  for (const conv of topConversions) {
    for (const ing of ingredients) {
      for (const qty of keyQuantities) {
        urls.push({ url: `${baseUrl}/${conv}/${ing.slug}/${qty}`, priority: "0.6" });
      }
    }
  }

  // Static pages
  for (const page of ["about", "contact", "privacy-policy", "terms"]) {
    urls.push({ url: `${baseUrl}/${page}`, priority: "0.4" });
  }

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(({ url, priority }) => `  <url>
    <loc>${url}</loc>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`).join("\n")}
</urlset>`;

  return new Response(sitemap, {
    headers: { "Content-Type": "application/xml" },
  });
}
