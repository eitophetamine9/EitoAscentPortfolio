"use client";

import { useState } from "react";
import { Award, Expand } from "lucide-react";
import { ParchmentScrollPanel } from "@/components/editorial/ParchmentScrollPanel";
import { CERTIFICATES } from "@/data/certificates";
import { CertificateLightbox } from "@/components/certificates/CertificateLightbox";

export function CertificatesCheckpoint() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="certificates-hall"
      aria-labelledby="certificates-hall-heading"
      className="scroll-mt-20 px-3 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <ParchmentScrollPanel>
          <header className="mb-8 space-y-2.5 border-b border-[var(--parchment-rule-strong)] pb-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-scroll-seal">
              PLATE V · CREDENTIALS HALL
            </p>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2
                id="certificates-hall-heading"
                className="font-display text-2xl font-bold tracking-wide text-scroll-ink sm:text-3xl lg:text-4xl"
              >
                Certificates of Participation
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-scroll-body sm:text-base">
                Verified congress participation and technical certification plates
                archived locally for full-resolution inspection.
              </p>
            </div>
          </header>

          <div className="grid gap-6 sm:grid-cols-2">
            {CERTIFICATES.map((certificate, index) => {
              const hasFailed = Boolean(failedImages[certificate.id]);

              return (
                <article
                  key={certificate.id}
                  className="flex flex-col border border-[var(--parchment-rule-strong)] bg-[#d8bd90]/40"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--parchment-rule)] px-4 py-2.5">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                      {certificate.plateCode}
                    </span>
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                      <span className="border border-[#593514] bg-[#1d140c] px-2 py-0.5 text-[#f2e6ce]">
                        {certificate.category}
                      </span>
                      <span className="font-semibold text-scroll-ink">{certificate.year}</span>
                    </div>
                  </div>

                  <div className="bg-[#1a130d] p-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Inspect ${certificate.title} certificate from ${certificate.issuer}`}
                      className="group relative block min-h-11 w-full overflow-hidden border border-bronze/40 bg-obsidian text-left cursor-pointer"
                    >
                      {hasFailed ? (
                        <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 px-4 text-center">
                          <Award
                            className="h-7 w-7 text-bronze-bright"
                            aria-hidden="true"
                          />
                          <p className="font-serif text-base text-parchment-light">
                            {certificate.title}
                          </p>
                          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-sand">
                            {certificate.issuer} · {certificate.year}
                          </p>
                        </div>
                      ) : (
                        <picture>
                          <source srcSet={certificate.webpSrc} type="image/webp" />
                          <img
                            src={certificate.fallbackSrc}
                            alt={certificate.alt}
                            loading="lazy"
                            decoding="async"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [certificate.id]: true,
                              }))
                            }
                            className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                          />
                        </picture>
                      )}

                      <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 border border-bronze/60 bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-parchment-light">
                        <Expand className="h-3 w-3" aria-hidden="true" />
                        <span>Inspect</span>
                      </span>
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-wide text-scroll-ink">
                        {certificate.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs font-medium uppercase tracking-[0.16em] text-scroll-muted">
                        {certificate.issuer}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 border border-[#6e451d] bg-[#d8bc8c]/75 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-scroll-ink hover:bg-[#cca970] transition-colors cursor-pointer"
                    >
                      <Expand className="h-3.5 w-3.5 shrink-0 text-scroll-seal" aria-hidden="true" />
                      <span>Open Certificate Lightbox</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </ParchmentScrollPanel>
      </div>

      <CertificateLightbox
        certificates={CERTIFICATES}
        activeIndex={activeIndex}
        onSelectIndex={(index) => setActiveIndex(index)}
        onClose={() => setActiveIndex(null)}
      />
    </section>
  );
}
