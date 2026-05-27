import { idr } from "@/lib/format";

/**
 * Store WhatsApp number — international format, no `+`, no leading zero.
 * Placeholder until Aryo confirms the real one (PRD §14 Open Question #5).
 * Real number replaces this single constant; nothing else changes.
 */
export const WHATSAPP_NUMBER = "628000000000";

export interface WaMessageLine {
  name: string;
  quantity: number;
  /** Already computed line total in integer rupiah (price × quantity). */
  lineTotal: number;
}

/**
 * Build the WhatsApp checkout message body.
 *
 * Format (English-led, Indonesian closing — matches the catalogue voice and
 * keeps the conversation native on the seller's side):
 *
 *   Hi Rituals — I'd like to order:
 *
 *   1. DF54 Single Dose Grinder × 1 — Rp4.500.000
 *   2. IKAPE Retractable WDT Tool × 2 — Rp998.000
 *
 *   Subtotal: Rp5.498.000
 *
 *   Mohon konfirmasi stok dan ongkir, terima kasih!
 *
 * Single-item "Request via WhatsApp" uses the same builder with one line.
 */
export function buildWhatsAppMessage(
  lines: WaMessageLine[],
  subtotal: number
): string {
  const header = "Hi Rituals — I'd like to order:";
  const closing = "Mohon konfirmasi stok dan ongkir, terima kasih!";

  if (lines.length === 0) {
    return [header, "", "(cart is empty)", "", closing].join("\n");
  }

  const itemLines = lines.map(
    (line, i) =>
      `${i + 1}. ${line.name} × ${line.quantity} — ${idr(line.lineTotal)}`
  );

  return [
    header,
    "",
    ...itemLines,
    "",
    `Subtotal: ${idr(subtotal)}`,
    "",
    closing,
  ].join("\n");
}

/**
 * Build the full wa.me checkout URL with the message URL-encoded.
 * `encodeURIComponent` correctly handles newlines, `×`, `Rp`, and IDR dots.
 */
export function waCheckoutUrl(
  lines: WaMessageLine[],
  subtotal: number,
  numberOverride?: string
): string {
  const number = numberOverride ?? WHATSAPP_NUMBER;
  const message = buildWhatsAppMessage(lines, subtotal);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
