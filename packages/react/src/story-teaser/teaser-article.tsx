"use client";

import { type ComponentProps, type CSSProperties, useEffect, useImperativeHandle, useRef, useState } from "react";
import { useMissingPicture } from "../picture/use-missing-picture.ts";

interface TeaserArticleProps extends ComponentProps<"article"> {
  hasPicture: boolean;
  ratio?: number;
}

export function TeaserArticle({ hasPicture, ratio, ref, style, ...props }: TeaserArticleProps) {
  const article = useRef<HTMLElement>(null);
  const missing = useMissingPicture(article);
  const [measured, setMeasured] = useState<number>();
  useImperativeHandle(ref, () => article.current as HTMLElement);

  useEffect(() => {
    const element = article.current;
    if (ratio || !element) return;
    const measure = () => {
      const image = element.querySelector<HTMLImageElement>(".np-story-teaser-frame img");
      if (image?.naturalWidth && image.naturalHeight) setMeasured(image.naturalWidth / image.naturalHeight);
    };
    measure();
    element.addEventListener("load", measure, true);
    return () => element.removeEventListener("load", measure, true);
  }, [ratio]);

  return (
    <article
      {...props}
      ref={article}
      data-picture={hasPicture && !missing ? "" : undefined}
      style={{ "--np-story-ratio": ratio ?? measured ?? 1, ...style } as CSSProperties}
    />
  );
}
