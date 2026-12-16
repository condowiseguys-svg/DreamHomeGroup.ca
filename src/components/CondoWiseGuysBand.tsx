import { condoWiseGuys, cwgLink } from "@/lib/site";

/** The Condo Wise Guys promotion that appears on most pages. */
export function CondoWiseGuysBand({ placement, heading }: { placement: string; heading?: string }) {
  return (
    <section className="bg-gradient-to-r from-navy-900 to-navy-800 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-300">Our sister company</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            {heading ?? "Buying a condo? Know what the strata documents say first."}
          </h2>
          <p className="mt-4 text-lg leading-8 text-silver-200">
            Condo Wise Guys reviews the strata package (Form B, depreciation report, minutes, bylaws,
            financials and insurance) and tells buyers in plain English what could cost them money,
            before they remove subjects. Built on the same 40 years of appraisal and reserve planning
            experience.
          </p>
        </div>
        <div className="rounded-2xl bg-white/10 p-6 ring-1 ring-white/15">
          <p className="text-sm text-silver-200">Strata document reviews from</p>
          <p className="mt-1 text-4xl font-bold">${condoWiseGuys.standardPrice}</p>
          <p className="mt-1 text-sm text-silver-200">
            Expert Reviewed by Brian Hill: ${condoWiseGuys.expertPrice}
          </p>
          <a
            href={cwgLink(placement)}
            className="mt-5 block rounded-lg bg-brand-600 px-5 py-3 text-center font-semibold hover:bg-brand-500"
          >
            Visit condowiseguys.com
          </a>
          <a
            href={cwgLink(`${placement}-sample`, "/sample-report")}
            className="mt-3 block text-center text-sm font-semibold text-brand-100 hover:text-white"
          >
            See a sample report
          </a>
          <a
            href={cwgLink(`${placement}-buyers-guide`, "/buyers-guide")}
            className="mt-2 block text-center text-sm font-semibold text-brand-100 hover:text-white"
          >
            Get the free Condo Buyers Guide
          </a>
        </div>
      </div>
    </section>
  );
}
