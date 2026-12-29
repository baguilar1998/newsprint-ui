interface Slide {
  start: number;
  end: number;
}

/** The slides on one line, measured from where the first one starts, in the direction of reading. */
export interface Track {
  slides: Slide[];
  /** How much of the line shows at once, without the margins at the sides. */
  room: number;
  position: number;
  lastPosition: number;
}

export interface View {
  /** The first and last slide that show in full. The first slide is 1. */
  first: number;
  last: number;
  total: number;
  isAtStart: boolean;
  isAtEnd: boolean;
}

/** Browsers round sizes and scroll positions in different ways. */
export const tolerance = 2;

export const isRightToLeft = (list: HTMLElement) => getComputedStyle(list).direction === "rtl";

export function measureTrack(list: HTMLElement): Track {
  const { paddingInlineStart, paddingInlineEnd } = getComputedStyle(list);
  const fromStart = isRightToLeft(list)
    ? (slide: HTMLElement) => list.clientWidth - slide.offsetLeft - slide.offsetWidth
    : (slide: HTMLElement) => slide.offsetLeft;
  const shown = ([...list.children] as HTMLElement[]).filter((slide) => slide.offsetWidth > 0);
  const edge = shown[0] ? fromStart(shown[0]) : 0;
  return {
    slides: shown.map((slide) => {
      const start = fromStart(slide) - edge;
      return { start, end: start + slide.offsetWidth };
    }),
    room: list.clientWidth - Number.parseFloat(paddingInlineStart) - Number.parseFloat(paddingInlineEnd),
    position: Math.abs(list.scrollLeft),
    lastPosition: Math.max(0, list.scrollWidth - list.clientWidth),
  };
}

export function viewAt({ slides, room, lastPosition }: Track, position: number): View {
  const showing = ({ start, end }: Slide) => Math.min(end, position + room) - Math.max(start, position);
  const isWhole = (slide: Slide) => showing(slide) >= slide.end - slide.start - tolerance;
  const first = slides.findIndex(isWhole);
  const largest = slides.reduce((best, slide, index) => (showing(slide) > showing(slides[best]!) ? index : best), 0);
  return {
    first: (first < 0 ? largest : first) + 1,
    last: (first < 0 ? largest : slides.findLastIndex(isWhole)) + 1,
    total: slides.length,
    isAtStart: position <= tolerance,
    isAtEnd: position >= lastPosition - tolerance,
  };
}

/** The first slide that does not show in full comes to the start. */
export function nextPosition(track: Track, position: number) {
  const next = track.slides[viewAt(track, position).last];
  return Math.min(next?.start ?? track.lastPosition, track.lastPosition);
}

/** Goes back over as many slides as fit, so that none is skipped. */
export function previousPosition({ slides, room, ...track }: Track, position: number) {
  const before = slides[viewAt({ slides, room, ...track }, position).first - 2];
  if (!before) return 0;
  const start = slides.find((slide) => before.end - slide.start <= room + tolerance) ?? before;
  return Math.min(start.start, before.start);
}
