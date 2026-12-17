"use client";

import { startTransition, useActionState } from "react";
import { requestQuote } from "./actions";
import { SERVICES, type QuoteState } from "./services";

const input =
  "mt-1 block w-full rounded-lg border-0 px-3 py-2.5 text-slate-900 ring-1 ring-slate-300 focus:ring-2 focus:ring-brand-600";

export function QuoteForm() {
  const [state, action, pending] = useActionState<QuoteState, FormData>(requestQuote, {});

  if (state.ok) {
    return (
      <div className="rounded-xl bg-green-50 p-6 ring-1 ring-green-200">
        <h2 className="text-xl font-semibold text-navy-900">Thanks, your request is on its way.</h2>
        <p className="mt-2 leading-7 text-slate-700">Brian will get back to you by email or phone.</p>
        {state.ref && <p className="mt-3 text-xs text-slate-500">Reference: {state.ref}</p>}
      </div>
    );
  }

  return (
    <form
      // Submitted by hand (not the form's action prop) so the visitor's typing is kept if an error shows.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
      className="space-y-5"
    >
      {/* Spam trap: invisible to people; named so browsers don't autofill it. */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <input name="hp_field" tabIndex={-1} autoComplete="new-password" defaultValue="" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">
          Name *
          <input name="name" required autoComplete="name" className={input} />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Email *
          <input name="email" type="email" required autoComplete="email" className={input} />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Phone
          <input name="phone" type="tel" autoComplete="tel" className={input} />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Service *
          <select name="service" required defaultValue="" className={input}>
            <option value="" disabled>
              Choose one
            </option>
            {SERVICES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Strata or property name
          <input name="property" placeholder="e.g. Lakeview Terrace, VIS1234" className={input} />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Address or community
          <input name="location" placeholder="e.g. West Kelowna" className={input} />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Number of units or lots
          <input name="units" inputMode="numeric" className={input} />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          When do you need it?
          <input name="timing" placeholder="e.g. before our spring AGM" className={input} />
        </label>
      </div>
      <label className="block text-sm font-medium text-slate-700">
        Anything else we should know?
        <textarea name="message" rows={5} className={input} />
      </label>
      {state.error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800 ring-1 ring-red-200">{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-500 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send quote request"}
      </button>
      <p className="text-xs leading-5 text-slate-500">
        We use your details only to reply to your request. See our <a href="/privacy" className="underline">privacy page</a>.
      </p>
    </form>
  );
}
