/**
 * Formats a numeric price for display with a comma decimal separator.
 * Example: 8000 -> "8000,00" (per project requirements).
 */
export function formatPrice(price: number): string {
  return price.toFixed(2).replace('.', ',');
}
