# Deployment

The site is plain HTML, CSS and a small script. Any static host works, and it needs no server or database.

## Before the first launch

1. Work through [`03-owner-confirmation.md`](03-owner-confirmation.md).
2. In `src/business.ts`:
   - set `confirmed: true` on each approved service
   - fill in `hours`
   - set `siteUrl`, for example `https://example.com` (no trailing slash)
   - set `ownerApproved: true`
3. Run `npm ci`, then `npm run build:live`. It stops with an explanation if anything required is missing.
4. Publish the `dist/` folder.

Never publish `dist-preview/` as the official site. It carries a preview banner and tells search engines to stay away.

## Hosting settings

For Cloudflare Pages, Netlify or similar:

| Setting | Value |
|---|---|
| Build command | `npm run build:live` |
| Output folder | `dist` |
| Node version | 22 |

Turn on HTTPS and redirect HTTP to it. The site must sit at the root of its domain, not in a subfolder.

## Estimate form

The live site hides the form until it is connected.

1. Create a form with a service that accepts a normal HTML form post and allows requests from your domain (Formspree works this way).
2. Put its HTTPS address in `formEndpoint`. This address is public by design. Never put a secret key in this project.
3. Name the service on the privacy page (`PrivacyPage` in `src/App.tsx`).
4. Send a real test request and check that it arrives.

The form sends `name`, `phone`, `job`, `best_time` and `_gotcha`. The last is a hidden spam trap: set the service to discard messages where it is filled in.

## After launch

- Add the website link to the Google Business Profile.
- Submit `/sitemap.xml` in Google Search Console.
- Check the structured data with Google's Rich Results Test.
- Update the rating and its date now and then, or set `rating: null` to hide it.
