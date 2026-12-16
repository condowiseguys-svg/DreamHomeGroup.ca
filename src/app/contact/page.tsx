import type { Metadata } from "next";
import { addressLine, site } from "@/lib/site";
import { QuoteForm } from "./QuoteForm";

export const metadata: Metadata = {
  title: "Request a Quote: Depreciation Reports and Appraisals",
  description: `Request a quote for a depreciation report, replacement cost appraisal or market value appraisal in BC. Call ${site.phone} or send the form.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.5fr_1fr]">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-navy-900">Request a quote</h1>
          <p className="mt-4 text-lg leading-8 text-slate-700">
            Tell us about the property and what you need. Brian will get back to you with a quote and to book
            an appointment.
          </p>
          <div className="mt-8">
            <QuoteForm />
          </div>
        </div>
        <aside className="h-fit space-y-5 rounded-xl bg-slate-50 p-6 leading-7 text-slate-700 ring-1 ring-slate-200">
          <div>
            <h2 className="font-semibold text-navy-900">Phone</h2>
            <a href={site.phoneHref} className="text-lg font-semibold text-brand-600">{site.phone}</a>
          </div>
          <div>
            <h2 className="font-semibold text-navy-900">Email</h2>
            <a href={`mailto:${site.email}`} className="break-all text-brand-600">{site.email}</a>
          </div>
          <div>
            <h2 className="font-semibold text-navy-900">Hours</h2>
            <p>{site.hours}</p>
          </div>
          <div>
            <h2 className="font-semibold text-navy-900">Mailing address</h2>
            <p>{addressLine}</p>
            <p className="text-sm text-slate-500">Mail only, no walk-in office. Appointments by arrangement.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
