import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-4xl font-bold tracking-tight text-navy-900">Page not found</h1>
        <p className="mt-4 text-lg leading-8 text-slate-700">That page may have moved when we updated our website.</p>
        <Link href="/" className="mt-8 inline-block rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-500">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
