import Image from "next/image";
import Link from "next/link";
import { addressLine, cwgLink, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-navy-950 text-silver-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <Image src="/mark.png" alt="" width={56} height={56} loading="eager" className="rounded-lg bg-white p-1" />
          <p className="mt-3 font-semibold text-white">{site.fullName}</p>
          <p className="mt-2 text-sm leading-6">
            Appraisals and depreciation reports in British Columbia since {site.since}.
          </p>
        </div>
        <div className="text-sm leading-7">
          <p className="font-semibold text-white">Services</p>
          <Link href="/depreciation-reports" className="block hover:text-white">Depreciation reports</Link>
          <Link href="/appraisals#replacement-cost" className="block hover:text-white">Replacement cost appraisals</Link>
          <Link href="/appraisals#market-value" className="block hover:text-white">Market value appraisals</Link>
          <Link href="/depreciation-reports#diy" className="block hover:text-white">Do-it-yourself reserve planning</Link>
          <Link href="/electrical-planning" className="block hover:text-white">Electrical planning reports</Link>
        </div>
        <div className="text-sm leading-7">
          <p className="font-semibold text-white">Contact</p>
          <a href={site.phoneHref} className="block hover:text-white">{site.phone}</a>
          <a href={`mailto:${site.email}`} className="block hover:text-white">{site.email}</a>
          <p className="leading-6">Mailing address: {addressLine}</p>
          <p className="mt-2 leading-6 text-silver-200/80">{site.hours}</p>
          <Link href="/about" className="mt-2 block hover:text-white">About Brian Hill</Link>
          <Link href="/privacy" className="block hover:text-white">Privacy</Link>
        </div>
        <div className="text-sm leading-7">
          <p className="font-semibold text-white">Sister company</p>
          <a href={cwgLink("footer")} className="block font-semibold text-brand-300 hover:text-white">
            Condo Wise Guys
          </a>
          <p className="leading-6">
            Buying a condo or townhouse in BC? Get the strata documents reviewed before you remove subjects.
          </p>
          <a href={cwgLink("footer-buyers-guide", "/buyers-guide")} className="mt-2 block hover:text-white">
            Free Condo Buyers Guide
          </a>
          <a href={cwgLink("footer-guides", "/guides")} className="block hover:text-white">
            Guides for strata councils
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs leading-5 text-silver-200/70 sm:px-6">
          © {new Date().getFullYear()} {site.fullName}. Owned by Brian A. Hill, B.Comm., DAR, DRP, CRP.
        </p>
      </div>
    </footer>
  );
}
