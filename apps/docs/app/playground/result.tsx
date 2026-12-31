import { Button } from "newsprint-ui";
import { type RefObject, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { previewPath } from "../pages.ts";
import type { PlaygroundFile } from "./use-files.ts";

const widths = { Phone: 390, Tablet: 768, Fit: undefined };
type WidthName = keyof typeof widths;
const widthNames = Object.keys(widths) as WidthName[];

function useSize() {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setSize({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);
  return { box, size };
}

/** A screen that is wider than its pane gets smaller, so that all of it stays in view. */
export function Result({ frame, part }: { frame: RefObject<HTMLIFrameElement | null>; part: PlaygroundFile["part"] }) {
  const [name, setName] = useState<WidthName>("Fit");
  const { box, size } = useSize();
  const width = widths[name] ?? size.width;
  const scale = size.width ? Math.min(1, size.width / width) : 1;

  return (
    <section className="ide-result" aria-label="Result">
      <div className="ide-bar">
        <fieldset className="tools">
          <legend className="np-visually-hidden">Width of the result</legend>
          {widthNames.map((option) => (
            <Button key={option} aria-pressed={option === name} onClick={() => setName(option)}>
              {option}
            </Button>
          ))}
        </fieldset>
        {part && <Link to={part.path}>{part.name} docs</Link>}
      </div>
      <div className="ide-screen" ref={box}>
        <iframe
          ref={frame}
          src={`${previewPath}/`}
          title="What the code makes"
          style={{
            width: widths[name] ? width : "100%",
            height: `${100 / scale}%`,
            scale,
            left: Math.max(0, (size.width - width * scale) / 2),
          }}
        />
      </div>
    </section>
  );
}
