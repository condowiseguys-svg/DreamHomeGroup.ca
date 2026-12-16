import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { condoWiseGuys, cwgLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Condo Wise Guys: Strata Document Reviews for BC Condo Buyers",
  description:
    "Our sister company, Condo Wise Guys, reviews BC strata documents for buyers before they remove subjects: Form B, depreciation report, minutes, bylaws, financials and insurance. From $149.",
  alternates: { canonical: "/condo-wise-guys" },
};

const audiences = [
  {
    title: "Condo and townhouse buyers",
    body: "Upload the strata package and get a plain-English report on what could cost you money (special levies, deductibles, rental limits and more) in time for your subject removal.",
    cta: "Order a review",
    href: cwgLink("cwg-page-buyers", "/order"),
  },
  {
    title: "Realtors",
    body: "Give clients a clear read on the strata documents before subjects come off, so there are fewer surprises after closing.",
    cta: "For realtors",
    href: cwgLink("cwg-page-realtors", "/for-realtors"),
  },
  {
    title: "Strata councils",
    body: "The Strata Maintenance Manual, Strata Council Guide and Component Replacement Log Book help councils keep up with maintenance and records between depreciation reports.",
    cta: "Guides for councils",
    href: cwgLink("cwg-page-councils", "/guides"),
  },
];

export default function CondoWiseGuysPage() {
  return (
    <>
      <PageHero
        eyebrow="Our sister company"
        title="Condo Wise Guys"
        lead={`${condoWiseGuys.tagline}. Same owner, same 40 years of appraisal and reserve planning experience, built for people buying a strata home.`}
      />

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.4fr]">
          <div className="flex justify-center">
            <Image
              src="/condo-wise-guys-logo.png"
              alt="Condo Wise Guys logo"
              width={260}
              height={260}
              className="h-56 w-56 rounded-2xl shadow-lg ring-1 ring-slate-200"
            />
          </div>
          <div className="space-y-4 text-lg leading-8 text-slate-700">
            <h2 className="text-3xl font-bold tracking-tight text-navy-900">Know what the strata documents say before you remove subjects</h2>
            <p>
              A strata package can run to hundreds of pages. Condo Wise Guys reads all of it (Form B,
              depreciation report, council and AGM minutes, bylaws, financial statements and insurance) and
              gives buyers a clear report with risk ratings, page references and the questions to ask.
            </p>
            <p>
              Standard Review ${condoWiseGuys.standardPrice}. Expert Reviewed ${condoWiseGuys.expertPrice}, with
              every finding checked by Brian Hill before delivery.
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <a href={cwgLink("cwg-page-main")} className="rounded-lg bg-brand-600 px-6 py-3 text-center font-semibold text-white hover:bg-brand-500">
                Visit condowiseguys.com
              </a>
              <a href={cwgLink("cwg-page-sample", "/sample-report")} className="rounded-lg px-6 py-3 text-center font-semibold text-navy-900 ring-1 ring-slate-300 hover:bg-slate-50">
                See a sample report
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-3">
          {audiences.map((a) => (
            <div key={a.title} className="flex flex-col rounded-xl bg-white p-6 ring-1 ring-slate-200">
              <h3 className="text-xl font-semibold text-navy-900">{a.title}</h3>
              <p className="mt-3 flex-1 leading-7 text-slate-700">{a.body}</p>
              <a href={a.href} className="mt-5 font-semibold text-brand-600 hover:text-brand-500">{a.cta} →</a>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6">
          <h2 className="text-2xl font-bold tracking-tight text-navy-900">Free Condo Buyers Guide</h2>
          <p className="mt-3 text-lg leading-8 text-slate-700">
            What each strata document means and the red flags to watch for.
          </p>
          <a href={cwgLink("cwg-page-guide", "/buyers-guide")} className="mt-6 inline-block rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-500">
            Get the free guide
          </a>
        </div>
      </section>
    </>
  );
}
