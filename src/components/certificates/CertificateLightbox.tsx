"use client";

import { useEffect, useRef, useState } from "react";
import { Award, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { CertificateEntry } from "@/data/certificates";
import { useFocusTrap } from "@/components/a11y/useFocusTrap";

export interface CertificateLightboxProps {
  certificates: readonly CertificateEntry[];
  activeIndex: number | null;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export function CertificateLightbox({
  certificates,
  activeIndex,
  onSelectIndex,
  onClose,
}: CertificateLightboxProps) {
  const isOpen =
    activeIndex !== null && activeIndex >= 0 && activeIndex < certificates.length;
  const dialogRef = useRef<HTMLDivElement>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  useFocusTrap(dialogRef, isOpen, onClose);

  useEffect(() => {
    if (!isOpen || activeIndex === null || certificates.length <= 1) {
      return;
    }

    const count = certificates.length;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onSelectIndex((activeIndex + 1) % count);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onSelectIndex((activeIndex - 1 + count) % count);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, certificates.length, onSelectIndex]);

  if (!isOpen || activeIndex === null) {
    return null;
  }

  const activeCertificate = certificates[activeIndex];
  if (!activeCertificate) {
    return null;
  }

  const hasFailed = Boolean(failedIds[activeCertificate.id]);
  const total = certificates.length;

  const handleStep = (delta: number) => {
    if (total <= 1) {
      return;
    }
    onSelectIndex((activeIndex + delta + total) % total);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/90 p-3 backdrop-blur-[2px] sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-lightbox-title"
        tabIndex={-1}
        className="flex max-h-[92svh] w-full max-w-4xl flex-col border border-bronze/55 bg-obsidian text-parchment shadow-2xl"
      >
        <header className="flex items-start justify-between gap-4 border-b border-sand/20 bg-umber px-4 py-3.5 sm:px-6">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bronze-bright">
              <span>{activeCertificate.plateCode}</span>
              <span aria-hidden="true">·</span>
              <span>{activeCertificate.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeCertificate.year}</span>
            </div>
            <h2
              id="certificate-lightbox-title"
              className="font-display text-lg font-semibold tracking-wide text-parchment-light sm:text-2xl"
            >
              {activeCertificate.title}
            </h2>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-sand">
              Issuer: {activeCertificate.issuer}
            </p>
          </div>

          <button
            type="button"
            data-autofocus
            onClick={onClose}
            aria-label="Close certificate lightbox"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center border border-sand/25 bg-obsidian/75 text-parchment hover:border-bronze-bright hover:text-parchment-light transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto bg-obsidian/95 p-3 sm:p-5">
          <div className="border border-bronze/40 bg-umber/70 p-2 sm:p-3">
            {hasFailed ? (
              <div className="flex min-h-64 flex-col items-center justify-center gap-3 border border-sand/20 bg-obsidian px-6 py-12 text-center">
                <Award
                  className="h-8 w-8 text-bronze-bright"
                  aria-hidden="true"
                />
                <p className="font-display text-xl text-parchment-light">
                  {activeCertificate.title}
                </p>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-sand">
                  {activeCertificate.issuer} · {activeCertificate.year} ·{" "}
                  {activeCertificate.category}
                </p>
                <p className="text-sm text-sand/85">
                  Certificate plate image could not be loaded.
                </p>
              </div>
            ) : (
              <picture>
                <source srcSet={activeCertificate.webpSrc} type="image/webp" />
                <img
                  src={activeCertificate.fallbackSrc}
                  alt={activeCertificate.alt}
                  loading="eager"
                  decoding="async"
                  onError={() =>
                    setFailedIds((prev) => ({
                      ...prev,
                      [activeCertificate.id]: true,
                    }))
                  }
                  className="mx-auto block max-h-[64svh] w-auto max-w-full border border-sand/20 bg-obsidian object-contain"
                />
              </picture>
            )}
          </div>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-sand/20 bg-umber px-4 py-3.5 sm:px-6">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-sand">
            <span>
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <span className="ml-3 hidden text-bronze-bright sm:inline">
              Use ← / → or Esc
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              disabled={total <= 1}
              aria-label="Previous certificate"
              className="inline-flex min-h-11 items-center gap-1.5 border border-sand/30 bg-obsidian/80 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-parchment hover:border-bronze-bright disabled:opacity-40 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              disabled={total <= 1}
              aria-label="Next certificate"
              className="inline-flex min-h-11 items-center gap-1.5 border border-bronze/60 bg-obsidian/80 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-parchment-light hover:border-bronze-bright disabled:opacity-40 transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
