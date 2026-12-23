"use client";

import { useEffect, useState } from "react";
import { Expand, ImageOff } from "lucide-react";

export interface ArchivalPictureProps {
  webpSrc: string;
  fallbackSrc: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  frameLabel?: string;
  onInspect?: () => void;
  inspectLabel?: string;
}

export function ArchivalPicture({
  webpSrc,
  fallbackSrc,
  alt,
  width,
  height,
  className = "",
  imgClassName = "",
  priority = false,
  frameLabel,
  onInspect,
  inspectLabel,
}: ArchivalPictureProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [webpSrc, fallbackSrc]);

  const mediaNode = (
    <div
      className="relative overflow-hidden border border-[var(--sepia-rule)] bg-plate"
      style={hasError ? { aspectRatio: `${width} / ${height}` } : undefined}
    >
      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full min-h-40 w-full flex-col items-center justify-center gap-2.5 bg-umber/70 px-5 py-8 text-center"
        >
          <ImageOff className="h-5 w-5 text-bronze" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-bronze-bright">
            {frameLabel ?? "Archival Scroll Unavailable"}
          </span>
          <p className="max-w-xs text-xs leading-relaxed text-sand">{alt}</p>
        </div>
      ) : (
        <picture className="block w-full">
          <source srcSet={webpSrc} type="image/webp" />
          <img
            src={fallbackSrc}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? "eager" : "lazy"}
            decoding={priority ? "sync" : "async"}
            onError={() => setHasError(true)}
            className={`w-full h-auto object-cover ${imgClassName}`.trim()}
          />
        </picture>
      )}

      {onInspect ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center border border-[var(--sepia-rule-strong)] bg-obsidian/85 text-bronze-bright transition-colors group-hover:border-bronze-bright group-hover:bg-umber"
        >
          <Expand className="h-3.5 w-3.5" />
        </span>
      ) : null}
    </div>
  );

  const captionNode = frameLabel ? (
    <div className="flex items-center justify-between gap-3 border-t border-[var(--sepia-rule-subtle)] px-2 pt-2.5 pb-1">
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-sand">
        {frameLabel}
      </span>
      {onInspect ? (
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-bronze-bright">
          Inspect
        </span>
      ) : null}
    </div>
  ) : null;

  return (
    <figure
      className={`editorial-mount ${className}`.trim()}
      data-interactive={onInspect ? "true" : undefined}
    >
      {onInspect ? (
        <button
          type="button"
          onClick={onInspect}
          aria-label={inspectLabel ?? `Inspect ${alt}`}
          className="group block w-full min-h-11 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-bright"
        >
          {mediaNode}
          {captionNode}
        </button>
      ) : (
        <>
          {mediaNode}
          {captionNode}
        </>
      )}
    </figure>
  );
}
