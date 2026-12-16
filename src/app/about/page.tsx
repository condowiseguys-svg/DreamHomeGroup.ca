import type { Metadata } from "next";
import Image from "next/image";
import { CondoWiseGuysBand } from "@/components/CondoWiseGuysBand";
import { QuoteCta } from "@/components/QuoteCta";
import { founder, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Brian Hill: Appraiser and Reserve Planner, Kelowna",
  description:
    "Brian A. Hill, B.Comm., DAR, DRP, CRP: residential appraiser since 1986, reserve planner since 2012, founder of DreamHomeGroup.ca and Condo Wise Guys.",
  alternates: { canonical: "/about" },
};

const history = [
  "Brian Hill began his appraisal career at CMHC before moving into the private sector. As technology advanced and the industry evolved, so did Brian.",
  "He went on to work with The Appraisal Group, another independent firm, and then served as President of Associated Appraisal Co. in Saskatoon.",
  "Dream Home Appraisal began in 2000, providing residential appraisal services in Saskatchewan, Alberta and British Columbia. Its services expanded to include depreciation reports (also called reserve fund studies) and replacement cost estimates throughout BC, including the Okanagan Valley, the Shuswap, Vancouver Island and other BC communities. Today the company is DreamHomeGroup.ca – Real Property Solutions.",
  "In 2026 Brian launched Condo Wise Guys, which puts the same experience to work for people buying a strata home in BC.",
];

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl bg-slate-50 p-6 ring-1 ring-slate-200">
      <h3 className="font-semibold text-navy-900">{title}</h3>
      <ul className="mt-3 space-y-2 leading-7 text-slate-700">
        {items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-navy-900 to-navy-800 text-white">
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-center md:py-20">
          <Image src="/mark.png" alt="" width={160} height={160} className="h-28 w-28 shrink-0 rounded-2xl bg-white p-2 md:h-36 md:w-36" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-300">About {site.name}</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">{founder.name}</h1>
            <p className="mt-2 text-lg font-semibold text-silver-200">{founder.designations}</p>
            <p className="mt-4 text-lg leading-8 text-silver-200">{founder.summary}</p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl space-y-5 px-4 py-16 text-lg leading-8 text-slate-700 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-navy-900">Background</h2>
          {history.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-navy-900">Qualifications</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <List title="Designations" items={founder.designationsHeld.map((d) => `${d.name}: ${d.from}`)} />
            <List title="Education" items={founder.education} />
            <List title="Current roles" items={founder.current} />
            <List title="Past roles" items={founder.past} />
          </div>
        </div>
      </section>

      <CondoWiseGuysBand placement="about-band" />
      <QuoteCta />
    </>
  );
}
