const channelsOf = (hex: string) => [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16));

function luminance(hex: string) {
  const [red = 0, green = 0, blue = 0] = channelsOf(hex).map((channel) => {
    const share = channel / 255;
    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** From 1, the same colour, to 21, black on white. */
export function contrast(first: string, second: string) {
  const [dark = 0, light = 0] = [luminance(first), luminance(second)].sort((a, b) => a - b);
  return (light + 0.05) / (dark + 0.05);
}

/** Rounded down, so that 4.46 never looks like a pass. */
export const contrastText = (first: string, second: string) =>
  `${(Math.floor(contrast(first, second) * 10) / 10).toFixed(1)}\u00a0to\u00a01`;

/** Some of the first colour in the second. */
export function mix(first: string, second: string, share: number) {
  const other = channelsOf(second);
  const channels = channelsOf(first).map((channel, index) => Math.round(channel * share + other[index]! * (1 - share)));
  return `#${channels.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

/** The pairs of theme colours that WCAG 2.2 AA asks about, and the least contrast each one needs. */
export const pairs = [
  { name: "Ink on the page", text: "ink", background: "page", least: 4.5 },
  { name: "Ink on wall", text: "ink", background: "wall", least: 4.5 },
  { name: "Soft words on the page", text: "soft", background: "page", least: 4.5 },
  { name: "Soft words on wall", text: "soft", background: "wall", least: 4.5 },
  { name: "Focus outline on the page", text: "focus", background: "page", least: 3 },
  { name: "Focus outline on wall", text: "focus", background: "wall", least: 3 },
  { name: "Edge of a field on the page", text: "field", background: "page", least: 3 },
  { name: "Error colour on the page", text: "error", background: "page", least: 3 },
] as const;
