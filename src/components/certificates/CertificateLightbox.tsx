"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Award, ChevronLeft, ChevronRight, X } from "lucide-react";
import { ParchmentScrollPanel } from "@/components/editorial/ParchmentScrollPanel";
import {
  playParchmentClose,
  playParchmentRustle,
  playParchmentUnfurl,
} from "@/components/motion/RollingAudioEngine";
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
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const isOpen =
    activeIndex !== null &&
    activeIndex >= 0 &&
    activeIndex < certificates.length;

  const activeCertificate = isOpen ? certificates[activeIndex] : undefined;

  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      playParchmentUnfurl();
    }
    wasOpenRef.current = isOpen;
  }, [isOpen]);

  const handleClose = useCallback(() => {
    playParchmentClose();
    onClose();
  }, [onClose]);

  useFocusTrap(dialogRef, isOpen, handleClose);

  useEffect(() => {
    if (!isOpen || activeIndex === null || certificates.length < 2) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onSelectIndex(
          activeIndex === 0 ? certificates.length - 1 : activeIndex - 1,
        );
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onSelectIndex(
          activeIndex === certificates.length - 1 ? 0 : activeIndex + 1,
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, certificates.length, onSelectIndex]);

  if (!isOpen || activeIndex === null || !activeCertificate) {
    return null;
  }

  const hasFailed = Boolean(failedImages[activeCertificate.id]);

  const showPrevious = () => {
    playParchmentRustle();
    onSelectIndex(
      activeIndex === 0 ? certificates.length - 1 : activeIndex - 1,
    );
  };

  const showNext = () => {
    playParchmentRustle();
    onSelectIndex(
      activeIndex === certificates.length - 1 ? 0 : activeIndex + 1,
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/90 p-2.5 backdrop-blur-[3px] sm:p-5"
      data-lenis-prevent
      data-lenis-prevent-wheel
      data-lenis-prevent-touch
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-lightbox-title"
        tabIndex={-1}
        data-lenis-prevent
        data-lenis-prevent-wheel
        data-lenis-prevent-touch
        className="w-full max-w-4xl"
      >
        <ParchmentScrollPanel
          compact
          collapsible={false}
          bodyClassName="flex max-h-[86svh] flex-col !p-0"
        >
          <header className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--parchment-rule-strong)] px-5 py-3.5 sm:px-7">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                <span>{activeCertificate.plateCode}</span>
                <span aria-hidden="true">·</span>
                <span className="border border-[#593514] bg-[#1d140c] px-2 py-0.5 text-[#f2e6ce]">
                  {activeCertificate.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeCertificate.year}</span>
              </div>
              <h2
                id="certificate-lightbox-title"
                className="font-display text-xl font-bold tracking-wide text-scroll-ink sm:text-2xl"
              >
                {activeCertificate.title}
              </h2>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-scroll-muted">
                Issuer: {activeCertificate.issuer}
              </p>
            </div>

            <button
              type="button"
              data-autofocus
              onClick={handleClose}
              aria-label="Close certificate lightbox"
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center border border-[#4a2b10] bg-[#1c130b] text-[#f2e6ce] hover:bg-[#312013] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </header>

          <div
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
            className="parchment-scroll-area min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6"
          >
            <div className="border-2 border-[#5c3614] bg-[#1a130d] p-2 sm:p-3 shadow-md">
              {hasFailed ? (
                <div className="flex min-h-64 flex-col items-center justify-center gap-3 border border-sand/20 bg-obsidian px-6 py-12 text-center">
                  <Award
                    className="h-9 w-9 text-bronze-bright"
                    aria-hidden="true"
                  />
                  <p className="font-display text-xl text-parchment-light">
                    {activeCertificate.title}
                  </p>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-sand">
                    {activeCertificate.issuer} · {activeCertificate.year} ·{" "}
                    {activeCertificate.category}
                  </p>
                </div>
              ) : (
                <picture>
                  <source
                    srcSet={activeCertificate.webpSrc}
                    type="image/webp"
                  />
                  <img
                    src={activeCertificate.fallbackSrc}
                    alt={activeCertificate.alt}
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [activeCertificate.id]: true,
                      }))
                    }
                    className="mx-auto block max-h-[60svh] w-auto max-w-full border border-sand/20 bg-obsidian object-contain"
                  />
                </picture>
              )}
            </div>
          </div>

          <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[var(--parchment-rule-strong)] px-5 py-3.5 sm:px-7">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-scroll-muted">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(certificates.length).padStart(2, "0")} · Use ← / → or Esc
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous certificate"
                className="inline-flex min-h-11 items-center gap-1.5 border border-[#6e451d] bg-[#d5b583]/75 px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-scroll-ink hover:bg-[#c8a369] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next certificate"
                className="inline-flex min-h-11 items-center gap-1.5 border border-[#3d220c] bg-[#1c130b] px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#f2e6ce] hover:bg-[#312013] transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4 text-bronze-bright" aria-hidden="true" />
              </button>
            </div>
          </footer>
        </ParchmentScrollPanel>
      </div>
    </div>
  );
}
