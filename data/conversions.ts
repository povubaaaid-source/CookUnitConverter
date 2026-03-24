export interface ConversionType {
  from: string;
  to: string;
  slug: string;
  label: string;
  fromLabel: string;
  toLabel: string;
  description: string;
}

export const conversionTypes: ConversionType[] = [
  {
    from: "cups",
    to: "grams",
    slug: "cups-to-grams",
    label: "Cups to Grams",
    fromLabel: "cups",
    toLabel: "grams",
    description: "Convert cooking measurements from US cups to grams for precise weighing.",
  },
  {
    from: "grams",
    to: "cups",
    slug: "grams-to-cups",
    label: "Grams to Cups",
    fromLabel: "grams",
    toLabel: "cups",
    description: "Convert grams back to US cup measurements for volume-based recipes.",
  },
  {
    from: "tablespoons",
    to: "grams",
    slug: "tablespoons-to-grams",
    label: "Tablespoons to Grams",
    fromLabel: "tablespoons",
    toLabel: "grams",
    description: "Convert tablespoon measurements to grams for accurate recipe scaling.",
  },
  {
    from: "grams",
    to: "tablespoons",
    slug: "grams-to-tablespoons",
    label: "Grams to Tablespoons",
    fromLabel: "grams",
    toLabel: "tablespoons",
    description: "Convert grams to tablespoons for smaller ingredient measurements.",
  },
  {
    from: "teaspoons",
    to: "grams",
    slug: "teaspoons-to-grams",
    label: "Teaspoons to Grams",
    fromLabel: "teaspoons",
    toLabel: "grams",
    description: "Convert teaspoon amounts to grams for precise leavener and spice measurements.",
  },
  {
    from: "ounces",
    to: "grams",
    slug: "ounces-to-grams",
    label: "Ounces to Grams",
    fromLabel: "ounces",
    toLabel: "grams",
    description: "Convert imperial ounces to metric grams for international recipe adaptation.",
  },
  {
    from: "grams",
    to: "ounces",
    slug: "grams-to-ounces",
    label: "Grams to Ounces",
    fromLabel: "grams",
    toLabel: "ounces",
    description: "Convert metric grams to imperial ounces for US-style recipes.",
  },
  {
    from: "cups",
    to: "ml",
    slug: "cups-to-ml",
    label: "Cups to Milliliters",
    fromLabel: "cups",
    toLabel: "ml",
    description: "Convert US cup volumes to milliliters for liquid ingredients.",
  },
  {
    from: "ml",
    to: "cups",
    slug: "ml-to-cups",
    label: "Milliliters to Cups",
    fromLabel: "ml",
    toLabel: "cups",
    description: "Convert milliliters to US cups for adapting metric liquid measurements.",
  },
  {
    from: "tablespoons",
    to: "ml",
    slug: "tablespoons-to-ml",
    label: "Tablespoons to Milliliters",
    fromLabel: "tablespoons",
    toLabel: "ml",
    description: "Convert tablespoons to milliliters for liquid ingredient accuracy.",
  },
  {
    from: "ml",
    to: "tablespoons",
    slug: "ml-to-tablespoons",
    label: "Milliliters to Tablespoons",
    fromLabel: "ml",
    toLabel: "tablespoons",
    description: "Convert milliliters back to tablespoons for volume-based measurements.",
  },
];

export function getConversionBySlug(slug: string): ConversionType | undefined {
  return conversionTypes.find((c) => c.slug === slug);
}

export const quantities = [
  { value: "0.25", label: "¼", display: "1/4" },
  { value: "0.33", label: "⅓", display: "1/3" },
  { value: "0.5", label: "½", display: "1/2" },
  { value: "0.67", label: "⅔", display: "2/3" },
  { value: "0.75", label: "¾", display: "3/4" },
  { value: "1", label: "1", display: "1" },
  { value: "1.5", label: "1½", display: "1.5" },
  { value: "2", label: "2", display: "2" },
  { value: "2.5", label: "2½", display: "2.5" },
  { value: "3", label: "3", display: "3" },
  { value: "4", label: "4", display: "4" },
  { value: "5", label: "5", display: "5" },
];

export const tableQuantities = [
  { value: 0.25, label: "¼" },
  { value: 0.33, label: "⅓" },
  { value: 0.5, label: "½" },
  { value: 0.67, label: "⅔" },
  { value: 0.75, label: "¾" },
  { value: 1, label: "1" },
  { value: 1.5, label: "1½" },
  { value: 2, label: "2" },
  { value: 3, label: "3" },
];
