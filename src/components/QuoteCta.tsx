import Link from "next/link";
import { site } from "@/lib/site";

export function QuoteCta({ title = "Request a quote" }: { title?: string }) {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-navy-900">{title}</h2>
          <p className="mt-2 text-slate-700">
            Tell us about the property and Brian will get back to you with a quote.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="rounded-lg bg-brand-600 px-6 py-3 text-center font-semibold text-white hover:bg-brand-500">
            Request a quote
          </Link>
          <a href={site.phoneHref} className="rounded-lg px-6 py-3 text-center font-semibold text-navy-900 ring-1 ring-slate-300 hover:bg-white">
            Call {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
