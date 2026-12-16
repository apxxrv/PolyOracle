# PolyOracle

A prediction-market research prototype. It reads active markets from Polymarket, looks for related news and Reddit discussions, then asks Claude to summarize the evidence. A Next.js route runs the analysis and stores selected results in Supabase.

**Status:** backend prototype. The home page is a title screen. The large-trade examples in hybrid mode are simulated from aggregate volume; they are not observed orders. The engine does not place trades.

## Build locally

Use Node.js 24 and npm. Building and opening the landing page require no provider credentials.

```sh
npm ci
npm run build
npm start
```

Open http://localhost:3000. For development, use `npm run dev` instead of the production build and start commands.

## Run an analysis

1. Create a development Supabase project and apply [the schema](supabase/schema.sql).
2. Copy `.env.local.example` to `.env.local`. Set the Supabase URL and keys, `ANTHROPIC_API_KEY`, `NEWS_API_KEY`, the Reddit credentials and a fresh `CRON_SECRET`. Keep the service key and cron secret server-side.
3. Restart the dev server. `GET` and `POST` on `/api/cron` require `Authorization: Bearer <CRON_SECRET>`. A missing server secret disables the endpoint. Authorized calls use external services and can write to the database.

The scripts under `scripts/` are live integration probes. `npm run test:cron` invokes the engine directly, bypassing HTTP authentication. A successful build only checks the application code, not provider access.

Start with [market ingestion](lib/api/polymarket.ts), [the analysis prompt](lib/ai/prompts.ts) and [the signal pipeline](lib/engine/signal-generator.ts). The hackathon planning files record the original scope.
