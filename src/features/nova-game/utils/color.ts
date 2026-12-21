/**
 * Lightens (positive amount) or darkens (negative amount) a 6-digit hex color.
 *
 * @param color - Hex color string in `#RRGGBB` format.
 * @param amount - Factor in `[-1, 1]` where positive lightens and negative darkens.
 */
export function shadeHexColor(color: string, amount: number): string {
  const clampedAmount = Math.max(-1, Math.min(1, amount));
  const value = Number.parseInt(color.slice(1), 16);
  const channels = [16, 8, 0].map((shift) => (value >> shift) & 0xff);
  const adjusted = channels.map((channel) =>
    Math.round(
      channel + (clampedAmount >= 0 ? 255 - channel : channel) * clampedAmount,
    ),
  );

  return `#${adjusted.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
}
