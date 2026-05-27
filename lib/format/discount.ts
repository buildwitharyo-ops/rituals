/**
 * Discount % derived at read time (SCHEMA §5). Never stored.
 *
 * Returns null when the discount shouldn't be shown:
 *  - compareAt is null / undefined
 *  - compareAt is not strictly greater than price
 *  - either input is not a positive finite number
 *
 * Always returns a positive integer (rounded) when valid.
 */
export function discountPercent(
  price: number,
  compareAt: number | null | undefined
): number | null {
  if (compareAt == null) return null;
  if (!Number.isFinite(price) || !Number.isFinite(compareAt)) return null;
  if (compareAt <= 0 || price <= 0) return null;
  if (compareAt <= price) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
}
