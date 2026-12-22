export default function HomePage() {
  return (
    <main id="main-content" className="min-h-[100svh] flex items-center justify-center px-6 py-16">
      <section className="max-w-3xl w-full border border-[var(--sepia-rule)] bg-umber/70 p-8 sm:p-12">
        <p className="font-mono text-xs tracking-[0.22em] uppercase text-bronze">
          @eitophetamine9 · Ascent Scaffold
        </p>
        <h1 className="mt-4 font-display text-3xl sm:text-5xl text-parchment-light tracking-wide">
          John Erick I. Santizo
        </h1>
        <p className="mt-4 text-sand text-lg leading-relaxed">
          3rd-year BSCS student at CIT-U (Cebu City, Philippines), focused on cybersecurity,
          full-stack web development, and indie game creation.
        </p>
      </section>
    </main>
  );
}
