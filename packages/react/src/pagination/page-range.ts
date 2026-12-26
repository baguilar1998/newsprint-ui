export interface Place {
  key: string | number;
  /** Without a page, it is a gap. */
  page?: number;
  /** Some places only show where the list is wide, or only where it is narrow. */
  only?: "wide" | "narrow";
}

export interface PageRange {
  current: number;
  last: number;
  places: Place[];
}

/** The pages in the middle, with the same number of places wherever the reader is. A gap takes a place too. */
function findMiddle(current: number, last: number, beside: number) {
  const start = Math.max(3, Math.min(current - beside, last - 2 - 2 * beside));
  const end = Math.min(last - 2, Math.max(current + beside, 3 + 2 * beside));
  return { start, end, gapBefore: start > 3, gapAfter: end < last - 2 };
}

/** Five numbers and two arrows are wider than a small phone, so there one page makes room. */
const middleOfFive = (current: number) => ({ start: 3, end: 3, gapBefore: current > 3, gapAfter: current <= 3 });

type Middle = ReturnType<typeof findMiddle>;

const shows = (page: number, last: number, { start, end, gapBefore, gapAfter }: Middle) =>
  page === 1 ||
  page === last ||
  (page >= start && page <= end) ||
  (page === 2 && !gapBefore) ||
  (page === last - 1 && !gapAfter);

/** Which pages to show. The narrow list always shows some of the pages of the wide one. */
export function findPageRange(currentPage: number, total: number): PageRange | null {
  const last = Math.floor(total);
  if (!Number.isFinite(last) || last < 2) return null;
  const current = Math.min(last, Math.max(1, Math.floor(currentPage) || 1));

  const wide = findMiddle(current, last, 1);
  const narrow = last === 5 ? middleOfFive(current) : findMiddle(current, last, 0);

  const middle = Array.from({ length: Math.max(0, wide.end - wide.start + 1) }, (_, index) => wide.start + index);
  const pages = [...new Set([1, 2, ...middle, last - 1, last])]
    .filter((page) => page >= 1 && shows(page, last, wide))
    .map((page): Place => ({ key: page, page, only: shows(page, last, narrow) ? undefined : "wide" }));

  const gap = (key: string, inWide: boolean, inNarrow: boolean): Place[] =>
    inNarrow ? [{ key, only: inWide ? undefined : "narrow" }] : [];

  return {
    current,
    last,
    places: [
      ...pages.slice(0, 1),
      ...gap("gap-before", wide.gapBefore, narrow.gapBefore),
      ...pages.slice(1, -1),
      ...gap("gap-after", wide.gapAfter, narrow.gapAfter),
      ...pages.slice(-1),
    ],
  };
}
