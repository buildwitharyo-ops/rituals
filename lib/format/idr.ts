/**
 * Format a number as Indonesian Rupiah with dot thousands separator, no decimals.
 *
 * Quick check:
 *   idr(1200000)   => "Rp1.200.000"
 *   idr(170000)    => "Rp170.000"
 *   idr(8750000)   => "Rp8.750.000"
 *   idr(0)         => "Rp0"
 *
 * Uses Intl.NumberFormat then normalizes the non-breaking space some locales
 * insert between the currency symbol and the digits, so the output is always
 * "Rp" followed immediately by the dot-grouped amount.
 */
export function idr(amount: number): string {
  if (!Number.isFinite(amount)) return "Rp0";
  const rounded = Math.round(amount);
  const formatted = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(rounded);
  return formatted.replace(/\s/g, "");
}
