import fs from "node:fs";
import path from "node:path";
import { downloads } from "@/lib/site";

/** Lists only the downloads whose PDF is actually in public/downloads, so there are no dead links. */
export function Downloads() {
  const available = downloads.filter((d) => fs.existsSync(path.join(process.cwd(), "public", "downloads", d.file)));
  if (available.length === 0) return null;
  return (
    <section id="downloads" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-navy-900">Free downloads for strata councils</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {available.map((d) => (
            <li key={d.file}>
              <a
                href={`/downloads/${d.file}`}
                className="flex items-center justify-between gap-3 rounded-lg px-4 py-3 ring-1 ring-slate-200 hover:ring-brand-300"
              >
                <span className="font-medium text-navy-900">{d.title}</span>
                <span className="shrink-0 text-xs text-slate-500">{d.source ? `${d.source} · PDF` : "PDF"}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
