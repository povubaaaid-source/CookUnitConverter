import { Ingredient } from "@/data/ingredients";

export function convert(
  value: number,
  fromUnit: string,
  toUnit: string,
  ingredient: Ingredient
): number {
  if (isNaN(value) || value < 0) return 0;

  // Step 1: Convert input to grams (master reference unit)
  let grams: number;

  switch (fromUnit) {
    case "cups":
      grams = value * ingredient.densities.cup;
      break;
    case "tablespoons":
      grams =
        value *
        (ingredient.densities.tablespoon ?? ingredient.densities.cup / 16);
      break;
    case "teaspoons":
      grams =
        value *
        (ingredient.densities.teaspoon ?? ingredient.densities.cup / 48);
      break;
    case "ounces":
      grams = value * 28.3495;
      break;
    case "ml":
      grams = value * (ingredient.densities.cup / 237);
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
      return roundSensibly(grams);
    case "cups":
      return roundSensibly(grams / ingredient.densities.cup);
    case "tablespoons":
      return roundSensibly(
        grams /
          (ingredient.densities.tablespoon ?? ingredient.densities.cup / 16)
      );
    case "teaspoons":
      return roundSensibly(
        grams /
          (ingredient.densities.teaspoon ?? ingredient.densities.cup / 48)
      );
    case "ounces":
      return roundSensibly(grams / 28.3495);
    case "ml":
      return roundSensibly(grams / (ingredient.densities.cup / 237));
    default:
      throw new Error(`Unknown unit: ${toUnit}`);
  }
}

function roundSensibly(value: number): number {
  if (value === 0) return 0;
  if (value >= 100) return Math.round(value * 10) / 10;
  if (value >= 10) return Math.round(value * 100) / 100;
  return Math.round(value * 1000) / 1000;
}

export function formatResult(value: number, unit: string): string {
  if (value === 0) return "0";
  const rounded = roundSensibly(value);
  const formatted = rounded % 1 === 0 ? rounded.toString() : rounded.toString();
  return `${formatted} ${unit}`;
}

export function fractionToDecimal(fraction: string): number {
  const parts = fraction.split("/");
  if (parts.length === 2) {
    return parseFloat(parts[0]) / parseFloat(parts[1]);
  }
  return parseFloat(fraction);
}

export function getTableQuantities(
  fromUnit: string,
  toUnit: string,
  ingredient: Ingredient
): { from: string; to: string }[] {
  const baseQuantities = [0.25, 0.33, 0.5, 0.67, 0.75, 1, 1.5, 2, 3];
  return baseQuantities.map((q) => ({
    from: formatFraction(q),
    to: roundSensibly(convert(q, fromUnit, toUnit, ingredient)).toString(),
  }));
}

function formatFraction(value: number): string {
  const map: Record<number, string> = {
    0.25: "¼",
    0.33: "⅓",
    0.5: "½",
    0.67: "⅔",
    0.75: "¾",
    1: "1",
    1.5: "1½",
    2: "2",
    3: "3",
  };
  return map[value] ?? value.toString();
}
