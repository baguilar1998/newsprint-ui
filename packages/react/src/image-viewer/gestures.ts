export interface Point {
  x: number;
  y: number;
}

interface Actions {
  level: () => number;
  zoomTo: (level: number, from: Point, to?: Point) => void;
  swipe: (side: -1 | 1) => void;
  doubleClick: (point: Point) => void;
}

/** Safari on a Mac tells about a trackpad pinch in its own way. */
interface GestureEvent extends UIEvent {
  scale: number;
  clientX: number;
  clientY: number;
}

const doubleClickTime = 400;
const doubleClickDistance = 24;
const dragDistance = 4;
const swipeDistance = 48;

const pointOf = ({ clientX, clientY }: { clientX: number; clientY: number }): Point => ({ x: clientX, y: clientY });

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

const between = (a: Point, b: Point): Point => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

export function middleOf(element: HTMLElement): Point {
  const { left, top } = element.getBoundingClientRect();
  return { x: left + element.clientWidth / 2, y: top + element.clientHeight / 2 };
}

export function listenToGestures(stage: HTMLElement, { level, zoomTo, swipe, doubleClick }: Actions) {
  const listening = new AbortController();
  const { signal } = listening;
  const isZoomed = () => level() > 1;

  let drag: { from: Point; last: Point; hasMoved: boolean } | undefined;
  stage.addEventListener(
    "pointerdown",
    (event) => {
      drag = undefined;
      // The stage itself is only pressed where its scrollbars are.
      if (event.pointerType !== "mouse" || event.button !== 0 || event.target === stage || !isZoomed()) return;
      drag = { from: pointOf(event), last: pointOf(event), hasMoved: false };
      stage.setPointerCapture(event.pointerId);
    },
    { signal },
  );
  stage.addEventListener(
    "pointermove",
    (event) => {
      if (!drag || !stage.hasPointerCapture(event.pointerId)) return;
      const point = pointOf(event);
      drag.hasMoved ||= distance(drag.from, point) > dragDistance;
      if (!drag.hasMoved) return;
      stage.scrollLeft -= point.x - drag.last.x;
      stage.scrollTop -= point.y - drag.last.y;
      drag.last = point;
    },
    { signal },
  );
  stage.addEventListener("dragstart", (event) => event.preventDefault(), { signal });

  let lastClick: { at: number; point: Point } | undefined;
  stage.addEventListener(
    "click",
    (event) => {
      const wasDrag = drag?.hasMoved;
      drag = undefined;
      if (wasDrag) return;
      const point = pointOf(event);
      const isDouble =
        lastClick &&
        event.timeStamp - lastClick.at < doubleClickTime &&
        distance(lastClick.point, point) < doubleClickDistance;
      lastClick = isDouble ? undefined : { at: event.timeStamp, point };
      if (isDouble) doubleClick(point);
      else if (isZoomed()) {
        const middle = middleOf(stage);
        stage.scrollBy({
          left: point.x - middle.x,
          top: point.y - middle.y,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
      }
    },
    { signal },
  );

  stage.addEventListener(
    "wheel",
    (event) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      const pixels = event.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? event.deltaY : event.deltaY * 16;
      zoomTo(level() * Math.exp(-Math.max(-30, Math.min(30, pixels)) / 100), pointOf(event));
    },
    { signal, passive: false },
  );

  let pinch: { distance: number; level: number; middle: Point } | undefined;
  let push: Point | undefined;
  stage.addEventListener(
    "touchstart",
    ({ touches: [one, two] }) => {
      push = one && !two && !isZoomed() ? pointOf(one) : undefined;
      pinch =
        one && two
          ? {
              distance: distance(pointOf(one), pointOf(two)),
              level: level(),
              middle: between(pointOf(one), pointOf(two)),
            }
          : undefined;
    },
    { signal, passive: true },
  );
  stage.addEventListener(
    "touchmove",
    (event) => {
      const [one, two] = event.touches;
      if (!pinch || !one || !two) return;
      if (event.cancelable) event.preventDefault();
      const middle = between(pointOf(one), pointOf(two));
      const wanted = (pinch.level * distance(pointOf(one), pointOf(two))) / pinch.distance;
      zoomTo(wanted, pinch.middle, middle);
      pinch.middle = middle;
    },
    { signal, passive: false },
  );
  stage.addEventListener(
    "touchend",
    ({ touches, changedTouches: [lifted] }) => {
      if (touches.length < 2) pinch = undefined;
      if (!push || !lifted) return;
      const end = pointOf(lifted);
      const across = end.x - push.x;
      if (Math.abs(across) > swipeDistance && Math.abs(across) > 2 * Math.abs(end.y - push.y))
        swipe(across > 0 ? -1 : 1);
      push = undefined;
    },
    { signal, passive: true },
  );
  stage.addEventListener(
    "touchcancel",
    () => {
      pinch = undefined;
      push = undefined;
    },
    { signal },
  );

  let gestureLevel = 1;
  const onGesture = (event: Event) => {
    event.preventDefault();
    if (pinch) return;
    if (event.type === "gesturestart") gestureLevel = level();
    else zoomTo(gestureLevel * (event as GestureEvent).scale, pointOf(event as GestureEvent));
  };
  stage.addEventListener("gesturestart", onGesture, { signal, passive: false });
  stage.addEventListener("gesturechange", onGesture, { signal, passive: false });

  return () => listening.abort();
}
