import Image from "next/image";
import Link from "next/link";
import { cwgLink } from "@/lib/site";

const links = [
  { href: "/depreciation-reports", label: "Depreciation reports" },
  { href: "/appraisals", label: "Appraisals" },
  { href: "/electrical-planning", label: "Electrical planning" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0" aria-label="DreamHomeGroup.ca home">
          <Image
            src="/logo.png"
            alt="DreamHomeGroup.ca – Real Property Solutions"
            width={1799}
            height={485}
            className="h-12 w-auto sm:h-14 xl:h-16"
            priority
          />
        </Link>
        <nav className="hidden items-center gap-5 whitespace-nowrap text-sm font-medium text-slate-700 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-brand-600">
              {l.label}
            </Link>
          ))}
          <a
            href={cwgLink("header")}
            className="rounded-full bg-brand-100 px-3 py-1 font-semibold text-navy-800 hover:bg-brand-300/40"
          >
            Condo Wise Guys
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-500 sm:block"
          >
            Request a quote
          </Link>
          <details className="relative lg:hidden">
            <summary className="cursor-pointer list-none rounded-lg px-3 py-2 text-sm font-semibold text-navy-900 ring-1 ring-slate-300 [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white p-2 text-sm shadow-xl ring-1 ring-slate-200">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50">
                  {l.label}
                </Link>
              ))}
              <a href={cwgLink("mobile-menu")} className="block rounded-lg px-3 py-2 font-semibold text-brand-600 hover:bg-slate-50">
                Condo Wise Guys: strata document reviews
              </a>
              <Link href="/contact" className="mt-1 block rounded-lg bg-brand-600 px-3 py-2 text-center font-semibold text-white">
                Request a quote
              </Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
