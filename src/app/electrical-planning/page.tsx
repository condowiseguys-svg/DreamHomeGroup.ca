import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { QuoteCta } from "@/components/QuoteCta";
import { cwgLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Electrical Planning Reports for BC Stratas: Deadlines and Requirements",
  description:
    "BC strata corporations with five or more lots must get an electrical planning report by December 31, 2026 (Metro Vancouver, Fraser Valley, Capital Region) or December 31, 2028 (the rest of BC, including the Okanagan).",
  alternates: { canonical: "/electrical-planning" },
};

const covers = [
  "How much electrical capacity the strata has available",
  "The current demand on the electrical system",
  "Likely future demand from EV charging, heat pumps, cooling and other conversions",
  "Whether upgrades may be needed, and how to manage within existing capacity",
];

export default function ElectricalPlanningPage() {
  return (
    <>
      <PageHero
        eyebrow="Information for strata councils"
        title="Electrical planning reports"
        lead="BC now requires most strata corporations to get an electrical planning report. Here is what it is, when it is due, and who can prepare it."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-4xl space-y-10 px-4 py-16 sm:px-6">
          <div className="rounded-xl bg-brand-100/60 p-6 ring-1 ring-brand-300/40">
            <h2 className="text-2xl font-bold tracking-tight text-navy-900">Deadlines</h2>
            <p className="mt-3 leading-7 text-slate-700">
              Strata corporations with <span className="font-semibold">five or more strata lots</span> must
              obtain an electrical planning report by:
            </p>
            <ul className="mt-4 space-y-3 leading-7 text-slate-700">
              <li>
                <span className="font-semibold text-navy-900">December 31, 2026</span> in Metro Vancouver, the
                Fraser Valley and the Capital Regional District (excluding the Gulf Islands)
              </li>
              <li>
                <span className="font-semibold text-navy-900">December 31, 2028</span> everywhere else in BC,
                including Kelowna and the Okanagan
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-navy-900">What the report covers</h2>
            <ul className="mt-4 space-y-3 leading-7 text-slate-700">
              {covers.map((c) => (
                <li key={c} className="flex gap-3">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand-600" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-navy-900">Who can prepare it</h2>
            <p className="mt-3 leading-7 text-slate-700">
              The Strata Property Regulation sets out who is a qualified electrical planner. It includes
              professional engineers and engineering licensees, certain applied science technologists and
              certified technicians, and electricians qualified under the Skilled Trades BC Act. Check the
              regulation for the current list before hiring.
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-6 ring-1 ring-slate-200">
            <h2 className="text-xl font-semibold text-navy-900">We don&apos;t prepare electrical planning reports</h2>
            <p className="mt-3 leading-7 text-slate-700">
              We can help you find a qualified provider, and we coordinate well with them: the electrical
              planning report and your{" "}
              <Link href="/depreciation-reports" className="font-semibold text-brand-600 hover:text-brand-500">
                depreciation report
              </Link>{" "}
              should tell the same story about upgrades and costs.
            </p>
            <p className="mt-3 leading-7 text-slate-700">
              Are you a qualified electrician or technologist who prepares these reports? Contact us: we are
              building a list of providers to refer strata councils to.
            </p>
          </div>

          <p className="text-sm leading-6 text-slate-500">
            Source: Province of British Columbia,{" "}
            <a
              href="https://www2.gov.bc.ca/gov/content/housing-tenancy/strata-housing/operating-a-strata/the-environment/electrical-planning-report"
              className="underline hover:text-slate-700"
            >
              Strata electrical planning report
            </a>
            . This page is general information, not legal advice. Councils looking to stay organized can use the{" "}
            <a href={cwgLink("epr-page-guides", "/guides")} className="underline hover:text-slate-700">
              Strata Council Guide
            </a>
            .
          </p>
        </div>
      </section>

      <QuoteCta title="Questions about your strata's reports?" />
    </>
  );
}
