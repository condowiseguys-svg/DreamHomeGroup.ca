import { testimonials } from "@/lib/site";

/** Hidden until Brian's client testimonials are added to src/lib/site.ts. */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-navy-900">What clients say</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-xl bg-slate-50 p-6 ring-1 ring-slate-200">
              <blockquote className="leading-7 text-slate-700">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-navy-900">
                {t.name}
                {t.role && <span className="block font-normal text-slate-500">{t.role}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
