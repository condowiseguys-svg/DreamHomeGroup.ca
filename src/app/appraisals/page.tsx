import type { Metadata } from "next";
import Link from "next/link";
import { CondoWiseGuysBand } from "@/components/CondoWiseGuysBand";
import { PageHero } from "@/components/PageHero";
import { QuoteCta } from "@/components/QuoteCta";

export const metadata: Metadata = {
  title: "Replacement Cost & Market Value Appraisals in Kelowna and BC",
  description:
    "Replacement cost (insurance) appraisals for strata, condo and residential buildings, and market value appraisals for lending, family property settlement and estates. Brian Hill, residential appraiser since 1986.",
  alternates: { canonical: "/appraisals" },
};

export default function AppraisalsPage() {
  return (
    <>
      <PageHero
        eyebrow="Appraisals"
        title="Replacement cost and market value appraisals"
        lead="Independent, unbiased appraisals from Brian Hill, a residential appraiser since 1986, approved with most lenders and experienced as an expert witness."
      />

      <section id="replacement-cost" className="scroll-mt-24 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
          <div className="space-y-4 text-lg leading-8 text-slate-700">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Insurance appraisals</p>
            <h2 className="text-3xl font-bold tracking-tight text-navy-900">Replacement cost appraisals</h2>
            <p>
              A replacement cost appraisal estimates what it would cost to rebuild the buildings after a total
              loss. It is the number your insurer needs, and it is very different from market value.
            </p>
            <p>
              Under-insure, and owners may face a large shortfall after a fire or flood. Over-insure, and the
              strata pays more premium than it needs to.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-6 ring-1 ring-slate-200">
            <h3 className="text-xl font-semibold text-navy-900">For</h3>
            <ul className="mt-4 space-y-3 leading-7 text-slate-700">
              <li>Strata corporations: apartment, townhouse and bare land stratas</li>
              <li>Condominium buildings</li>
              <li>Houses and other residential properties</li>
            </ul>
            <p className="mt-5 leading-7 text-slate-700">
              Serving the Okanagan Valley, the Shuswap, Vancouver Island and other BC communities. Pairs well
              with a{" "}
              <Link href="/depreciation-reports" className="font-semibold text-brand-600 hover:text-brand-500">
                depreciation report
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section id="market-value" className="scroll-mt-24 bg-slate-50">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
          <div className="space-y-4 text-lg leading-8 text-slate-700">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Residential</p>
            <h2 className="text-3xl font-bold tracking-tight text-navy-900">Market value appraisals</h2>
            <p>
              An independent opinion of what a home would sell for, prepared to professional standards and
              accepted by most lenders.
            </p>
            <p>High-value properties are a specialty.</p>
          </div>
          <div className="rounded-xl bg-white p-6 ring-1 ring-slate-200">
            <h3 className="text-xl font-semibold text-navy-900">Common reasons for an appraisal</h3>
            <ul className="mt-4 space-y-3 leading-7 text-slate-700">
              <li>Mortgage lending and refinancing</li>
              <li>Family property settlement, including unbiased values for family court</li>
              <li>Estates and probate</li>
              <li>Expert witness work</li>
            </ul>
          </div>
        </div>
      </section>

      <CondoWiseGuysBand
        placement="appraisal-page-band"
        heading="Buying a condo? An appraisal tells you the value. The strata documents tell you the risk."
      />
      <QuoteCta title="Book an appraisal" />
    </>
  );
}
