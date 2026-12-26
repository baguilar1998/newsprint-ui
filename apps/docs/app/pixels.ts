export const pixels = (rem: string) => Math.round(Number.parseFloat(rem) * 16 * 100) / 100;

/** "1.5rem" becomes "24px", and a size that follows the window becomes "44 to 110px". */
export function sizeText(value: string) {
  const [, least, , most] = value.match(/^clamp\((.+), (.+), (.+)\)$/) ?? [];
  return least && most ? `${pixels(least)} to ${pixels(most)}px` : `${pixels(value)}px`;
}
