"use client";

import { useState } from "react";
import { Award, Expand } from "lucide-react";
import { CERTIFICATES } from "@/data/certificates";
import { CertificateLightbox } from "@/components/certificates/CertificateLightbox";

export function CertificatesCheckpoint() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="certificates-hall"
      aria-labelledby="certificates-hall-heading"
      className="scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 space-y-3 border border-sand/20 bg-obsidian/82 p-5 sm:p-6 backdrop-blur-[3px]">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-bronze-bright">
            PLATE V · CREDENTIALS HALL
          </p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="certificates-hall-heading"
              className="font-display text-2xl font-semibold tracking-wide text-parchment-light sm:text-3xl lg:text-4xl"
            >
              Certificates of Participation
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-sand sm:text-base">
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
                className="flex flex-col border border-sand/25 bg-umber/80"
              >
                <div className="flex items-center justify-between gap-2 border-b border-sand/15 px-4 py-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-bronze-bright">
                    {certificate.plateCode}
                  </span>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                    <span className="border border-bronze/50 bg-bronze/15 px-2 py-0.5 text-parchment-light">
                      {certificate.category}
                    </span>
                    <span className="text-sand">{certificate.year}</span>
                  </div>
                </div>

                <div className="bg-obsidian/70 p-3">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Inspect ${certificate.title} issued by ${certificate.issuer} (${certificate.year})`}
                    className="group relative block min-h-11 w-full overflow-hidden border border-bronze/40 bg-obsidian text-left"
                  >
                    {hasFailed ? (
                      <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2.5 px-5 text-center">
                        <Award
                          className="h-7 w-7 text-bronze-bright"
                          aria-hidden="true"
                        />
                        <span className="font-display text-base text-parchment-light">
                          {certificate.title}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sand">
                          {certificate.issuer} · {certificate.year}
                        </span>
                      </div>
                    ) : (
                      <picture>
                        <source
                          srcSet={certificate.webpSrc}
                          type="image/webp"
                        />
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

                <div className="flex flex-1 flex-col justify-between gap-4 border-t border-sand/15 p-4 sm:p-5">
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-semibold leading-snug tracking-wide text-parchment-light sm:text-xl">
                      {certificate.title}
                    </h3>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-sand">
                      {certificate.issuer}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-sand/15 pt-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sand/90">
                      {certificate.category} · {certificate.year}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className="inline-flex min-h-11 items-center gap-1.5 border border-bronze/55 bg-obsidian/80 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-parchment-light hover:border-bronze-bright transition-colors"
                    >
                      <span>View Plate</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <CertificateLightbox
        certificates={CERTIFICATES}
        activeIndex={activeIndex}
        onSelectIndex={setActiveIndex}
        onClose={() => setActiveIndex(null)}
      />
    </section>
  );
}
