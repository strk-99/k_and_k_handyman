# K&K Handyman Services website

A one-page website for a handyman business in Knoxville, TN. **This is a concept. The owner has not approved it, so do not publish it as the official site.**

## Commands

Needs Node 22 or later. Run `npm ci` first.

| Command | What it does |
|---|---|
| `npm run dev` | Local preview that updates as you edit |
| `npm run build` | Type-checks and builds the preview into `dist-preview/` |
| `npm run preview` | Serves the built preview |
| `npm run build:live` | Builds the launch version into `dist/`. Refuses until the owner has approved. |

The preview marks unconfirmed details with dashed notes. The live build leaves them out.

## Where things are

- `src/business.ts`: every business fact. Most updates happen here.
- `src/App.tsx`: page content and components
- `src/styles.css`: design
- `src/head.ts`: search and social sharing tags
- `src/main.ts`: estimate form behaviour
- `vite.config.ts`: turns the React components into plain HTML and guards the live build

## Documents

1. [Research report](docs/01-research-report.md)
2. [Image licences](docs/02-image-licences.md)
3. [Owner confirmation checklist](docs/03-owner-confirmation.md)
4. [Deployment](docs/04-deployment.md)
5. [QA results](docs/05-qa-results.md)
