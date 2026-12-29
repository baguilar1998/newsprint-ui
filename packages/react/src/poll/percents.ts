/**
 * Whole percentages that add up to 100 where they can. The largest remainders are rounded up, and options with the same
 * number of votes always get the same percentage, even when the sum is then 99 or 101.
 */
export function roundPercents(votes: number[]): number[] {
  const total = votes.reduce((sum, count) => sum + count, 0);
  if (total === 0) return votes.map(() => 0);

  const rests = new Map(votes.map((count) => [count, (count * 100) % total]));
  const roundedUp = new Set<number>();
  let left = votes.reduce((sum, count) => sum + ((count * 100) % total), 0) / total;

  for (const [count, rest] of [...rests].sort(([a, restA], [b, restB]) => restB - restA || b - a)) {
    const ties = votes.filter((other) => other === count).length;
    if (ties <= left || (left > 0 && rest * 2 >= total)) roundedUp.add(count);
    left -= ties;
    if (left <= 0) break;
  }

  return votes.map((count) => Math.floor((count * 100) / total) + (roundedUp.has(count) ? 1 : 0));
}

function formatFor(lang: string | undefined, options?: Intl.NumberFormatOptions) {
  try {
    return new Intl.NumberFormat(lang || "en", options);
  } catch {
    return new Intl.NumberFormat("en", options);
  }
}

/** Without a language it writes English, so that the server and every browser write the same. */
export function numbersIn(lang?: string) {
  const number = formatFor(lang);
  const percent = formatFor(lang, { style: "percent" });
  return {
    number: (count: number) => number.format(count),
    percent: (rounded: number, votes: number, total: number) => {
      if (rounded === 0 && votes > 0) return `<${percent.format(0.01)}`;
      if (rounded === 100 && votes < total) return `>${percent.format(0.99)}`;
      return percent.format(rounded / 100);
    },
  };
}
