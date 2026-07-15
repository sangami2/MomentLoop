# MomentLoop

Consumer social discovery demo: public content → app continuity → activation → sharing. Demo mode uses seeded content and browser-local persistence; no credentials are required.

## Run

`npm install && npm run dev`

Use `npm run build` to validate the production bundle. Deploy to Vercel by importing this repository; no environment variables are required.

## Structure

`app/` routes, `components/` reusable product UI, `data/` seeded moments, `lib/demo.ts` local adapters for analytics, experiments, privacy, saved content, and sharing. Native deep links, durable auth, media storage, analytics, and Creative Kit are future adapter boundaries.

## Limitations

This is an in-browser demo. Metrics are seeded illustrative data and generated user content is not durable across devices.
