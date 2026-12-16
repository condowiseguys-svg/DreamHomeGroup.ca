# DreamHomeGroup.ca

Website for DreamHomeGroup.ca – Real Property Solutions (Brian A. Hill). Next.js on Vercel, same
stack and design as condowiseguys.com. No database: quote requests are emailed through Resend.

## Settings (Vercel → Settings → Environment Variables, Production)

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | The same Resend key condowiseguys.com uses |
| `QUOTE_FROM` | `DreamHomeGroup.ca <quotes@condowiseguys.com>` (any address on a domain verified in Resend) |
| `QUOTE_TO` | Optional. Where quote requests go; defaults to DreamHomeCanada@gmail.com |

Without `RESEND_API_KEY` the quote form tells visitors to email or call instead.

## Adding content

- **Downloads:** put each PDF in `public/downloads/` with the file name listed in `src/lib/site.ts`.
  A download appears on the Depreciation Reports page only once its file is there.
- **Testimonials:** add them to `testimonials` in `src/lib/site.ts`, word for word. The section stays hidden while empty.
- **Phone, email, address, hours:** `site` in `src/lib/site.ts`. Keep them identical to the Google Business Profile.

## Old addresses

The GoDaddy site's `/depreciation-report`, `/appraisal` and `/contact-us` redirect permanently to the
new pages (`next.config.ts`), so existing links and Google results keep working.

## Local development

`npm install`, then `npm run dev`. The Inter font is bundled in `src/app/fonts` (no Google Fonts request).
