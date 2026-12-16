import type { Metadata } from "next";
import Link from "next/link";
import { CondoWiseGuysBand } from "@/components/CondoWiseGuysBand";
import { Downloads } from "@/components/Downloads";
import { PageHero } from "@/components/PageHero";
import { QuoteCta } from "@/components/QuoteCta";
import { Testimonials } from "@/components/Testimonials";
import { cwgLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Depreciation Reports for BC Strata Corporations",
  description:
    "Depreciation reports and reserve fund studies for BC strata corporations, prepared with your council using professional reserve fund analysis software. Full service or do-it-yourself. Based in Kelowna, serving all of BC.",
  alternates: { canonical: "/depreciation-reports" },
};

const included = [
  "An inventory of the common property components the strata is responsible for, such as roofs, siding, windows, paving, mechanical and electrical systems",
  "The expected remaining life and replacement cost of each component",
  "A 30-year projection of repair and replacement spending",
  "Funding models showing how the contingency reserve fund can pay for that work",
  "An annual expenditure schedule and cash flow schedules your council can use year to year",
  "Clear financial reports and charts that owners can follow",
];

const steps = [
  { title: "Quote and scope", body: "Tell us about the strata: number of lots, building type, age and any recent reports. We confirm the scope and fee." },
  { title: "Site visit and records", body: "We inspect the common property and review the plans, financials and maintenance history." },
  { title: "Analysis", body: "Components, costs and remaining lives go into our reserve fund analysis software, and we model several funding plans." },
  { title: "Draft review with council", body: "We walk your council through the draft. Council chooses the plan to present to owners as Proposed Funding Plan A." },
  { title: "Final report and AGM", body: "You receive the final report, and Brian can present it and answer owners' questions at the AGM." },
];

export default function DepreciationReportsPage() {
  return (
    <>
      <PageHero
        eyebrow="Depreciation reports · Reserve fund studies"
        title="Depreciation reports for BC strata corporations"
        lead="A depreciation report is your strata's long-term plan for repairing and replacing common property, and how to pay for it. We prepare it with your council, so the plan is fair to owners today and in the future."
      />

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
          <div className="space-y-4 text-lg leading-8 text-slate-700">
            <h2 className="text-3xl font-bold tracking-tight text-navy-900">Why your strata needs one</h2>
            <p>
              Under BC&apos;s Strata Property Act, strata corporations with five or more lots must obtain a
              depreciation report and update it every five years.
            </p>
            <p>
              A good report does more than meet the rule. It shows owners what is coming, avoids surprise
              special levies, and gives buyers confidence. That supports property values.
            </p>
            <p>
              Experienced and flexible: Brian Hill has appraised property since 1986, has prepared reserve
              plans since 2012, and helped develop the International Capital Budgeting Institute&apos;s
              reserve study standards.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-6 ring-1 ring-slate-200">
            <h3 className="text-xl font-semibold text-navy-900">What your report includes</h3>
            <ul className="mt-4 space-y-3 leading-7 text-slate-700">
              {included.map((i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand-600" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-navy-900">How it works</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-xl bg-white p-5 ring-1 ring-slate-200">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-semibold text-navy-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-700">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-2">
          <div className="rounded-xl p-6 ring-1 ring-slate-200">
            <h3 className="text-xl font-semibold text-navy-900">A stable funding plan</h3>
            <p className="mt-3 leading-7 text-slate-700">
              Professional reserve fund analysis software lets us test funding models side by side. The goal is the fairest, least burdensome
              plan for current and future owners, with contributions that keep pace with inflation.
            </p>
          </div>
          <div id="diy" className="scroll-mt-24 rounded-xl p-6 ring-1 ring-slate-200">
            <h3 className="text-xl font-semibold text-navy-900">Full service or do it yourself</h3>
            <p className="mt-3 leading-7 text-slate-700">
              Choose a full-service report, or licence professional reserve fund analysis software through us and prepare your own depreciation report or
              reserve fund plan, with as much or as little help from us as you want. Ask about the DIY program
              when you request a quote.
            </p>
          </div>
          <div className="rounded-xl p-6 ring-1 ring-slate-200">
            <h3 className="text-xl font-semibold text-navy-900">Insurance appraisal at the same time</h3>
            <p className="mt-3 leading-7 text-slate-700">
              Many stratas pair their depreciation report with a{" "}
              <Link href="/appraisals#replacement-cost" className="font-semibold text-brand-600 hover:text-brand-500">
                replacement cost appraisal
              </Link>{" "}
              so the building is insured for what it would really cost to rebuild.
            </p>
          </div>
          <div className="rounded-xl p-6 ring-1 ring-slate-200">
            <h3 className="text-xl font-semibold text-navy-900">Keep the plan working between reports</h3>
            <p className="mt-3 leading-7 text-slate-700">
              Our sister company sells the{" "}
              <a href={cwgLink("dr-page-guides", "/guides")} className="font-semibold text-brand-600 hover:text-brand-500">
                Strata Maintenance Manual, Strata Council Guide and Component Replacement Log Book
              </a>
              , written to help councils follow through on their depreciation report.
            </p>
          </div>
        </div>
      </section>

      <Downloads />
      <Testimonials />
      <CondoWiseGuysBand
        placement="dr-page-band"
        heading="Owners selling? Buyers will read your depreciation report."
      />
      <QuoteCta title="Request a depreciation report quote" />
    </>
  );
}
