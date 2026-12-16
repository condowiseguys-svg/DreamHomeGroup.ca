import Image from "next/image";
import Link from "next/link";
import { CondoWiseGuysBand } from "@/components/CondoWiseGuysBand";
import { QuoteCta } from "@/components/QuoteCta";
import { Testimonials } from "@/components/Testimonials";
import { cwgLink, founder, services, site } from "@/lib/site";

const approach = [
  {
    title: "Built with your council",
    body: "Reports are prepared with your council or directors, so the plan fits your building and what owners can manage.",
  },
  {
    title: "Stable, fair funding",
    body: "We test funding models to find a plan that is fair to current and future owners, with contributions that rise with inflation instead of in sudden jumps.",
  },
  {
    title: "Clear, not alarming",
    body: "We report facts and options, not labels. Words like “deficient” and “under-funded” scare buyers and can hurt property values without helping anyone plan.",
  },
  {
    title: "There at the AGM",
    body: "Brian can present the report to owners and answer their questions at your annual general meeting.",
  },
];

export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-b from-navy-900 to-navy-800 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.3fr_1fr] md:py-24">
          <div>
            <p className="inline-flex rounded-full bg-white/10 px-3 py-1 text-sm text-brand-300 ring-1 ring-white/15">
              Kelowna, BC · Serving BC strata corporations since {site.since}
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Depreciation reports and appraisals for BC stratas and homeowners
            </h1>
            <p className="mt-5 text-lg leading-8 text-silver-200">
              Depreciation reports (reserve fund studies), replacement cost appraisals for insurance,
              and market value appraisals, from an appraiser with 40 years of experience.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="rounded-lg bg-brand-600 px-6 py-3 text-center font-semibold hover:bg-brand-500">
                Request a quote
              </Link>
              <a href={site.phoneHref} className="rounded-lg px-6 py-3 text-center font-semibold ring-1 ring-white/30 hover:bg-white/10">
                Call {site.phone}
              </a>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 text-slate-900 shadow-2xl ring-1 ring-black/5">
            <div className="flex items-center gap-4">
              <Image src="/mark.png" alt="" width={72} height={72} className="h-16 w-16" />
              <div>
                <p className="text-lg font-semibold text-navy-900">{founder.name}</p>
                <p className="text-sm font-semibold text-slate-600">{founder.designations}</p>
              </div>
            </div>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-700">
              <li><span className="font-semibold text-navy-900">Appraiser since 1986</span>, starting at CMHC</li>
              <li><span className="font-semibold text-navy-900">Reserve planner since 2012</span>, DRP and CRP designations</li>
              <li><span className="font-semibold text-navy-900">ICBI Standards Committee</span> member, helping set reserve study standards</li>
              <li><span className="font-semibold text-navy-900">ICBI Board member</span>, International Capital Budgeting Institute</li>
            </ul>
            <Link href="/about" className="mt-5 inline-block text-sm font-semibold text-brand-600 hover:text-brand-500">
              About Brian →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-navy-900">Services</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/${s.slug}`}
                className="group rounded-xl bg-slate-50 p-6 ring-1 ring-slate-200 hover:ring-brand-300"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">{s.also}</p>
                <h3 className="mt-2 text-xl font-semibold text-navy-900">{s.title}</h3>
                <p className="mt-3 leading-7 text-slate-700">{s.summary}</p>
                <p className="mt-4 text-sm font-semibold text-brand-600 group-hover:text-brand-500">Learn more →</p>
              </Link>
            ))}
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Link href="/depreciation-reports#diy" className="rounded-xl p-6 ring-1 ring-slate-200 hover:ring-brand-300">
              <h3 className="font-semibold text-navy-900">Prefer to do it yourself?</h3>
              <p className="mt-2 leading-7 text-slate-700">
                Licence professional reserve fund analysis software through us and prepare your own depreciation report or reserve fund plan, with as much or
                as little help from us as you want.
              </p>
            </Link>
            <a href={cwgLink("home-council-guides", "/guides")} className="rounded-xl p-6 ring-1 ring-slate-200 hover:ring-brand-300">
              <h3 className="font-semibold text-navy-900">Guides for strata councils</h3>
              <p className="mt-2 leading-7 text-slate-700">
                The Strata Maintenance Manual, Strata Council Guide and Component Replacement Log Book, available
                from our sister company, Condo Wise Guys.
              </p>
            </a>
          </div>
        </div>
      </section>

      <CondoWiseGuysBand placement="home-band" />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-navy-900">How we work with strata councils</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((a) => (
              <div key={a.title}>
                <h3 className="font-semibold text-navy-900">{a.title}</h3>
                <p className="mt-2 leading-7 text-slate-700">{a.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 rounded-xl bg-brand-100/60 p-5 leading-7 text-navy-900">
            <span className="font-semibold">Areas served:</span> Kelowna and the Okanagan Valley, the Shuswap,
            Vancouver Island and other communities across British Columbia.
          </p>
        </div>
      </section>

      <Testimonials />
      <QuoteCta />
    </>
  );
}
