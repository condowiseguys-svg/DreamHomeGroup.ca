export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <section className="bg-gradient-to-b from-navy-900 to-navy-800 text-white">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-300">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-5 text-lg leading-8 text-silver-200">{lead}</p>
      </div>
    </section>
  );
}
