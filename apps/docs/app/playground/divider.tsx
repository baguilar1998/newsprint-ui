import type { KeyboardEvent, PointerEvent } from "react";

const least = 25;
const most = 75;
const steps: Record<string, number> = { ArrowLeft: -5, ArrowRight: 5, Home: -100, End: 100 };

interface DividerProps {
  /** The part of the width that the code has, in percent. */
  share: number;
  onChange: (share: number) => void;
}

/** The line between the code and the result. The mouse and the arrow keys move it. */
export function Divider({ share, onChange }: DividerProps) {
  const move = (next: number) => onChange(Math.round(Math.min(most, Math.max(least, next))));

  const drag = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const { left, width } = event.currentTarget.parentElement!.getBoundingClientRect();
    move(((event.clientX - left) / width) * 100);
  };

  const press = (event: KeyboardEvent) => {
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    move(share + step);
  };

  return (
    // biome-ignore lint/a11y/useSemanticElements: an hr cannot be moved
    <div
      className="ide-divider"
      role="separator"
      aria-label="Width of the code"
      aria-orientation="vertical"
      aria-valuenow={share}
      aria-valuemin={least}
      aria-valuemax={most}
      tabIndex={0}
      onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
      onPointerMove={drag}
      onDoubleClick={() => onChange(50)}
      onKeyDown={press}
    />
  );
}
