# Relay Event Driven

Reliable webhook delivery showcase. This milestone proves the Neon Postgres link end to end before the RabbitMQ delivery engine is added.

## Stack

- Next.js 16 App Router
- Neon Postgres through `pg`
- Neon CLI config in `neon.ts`

## Neon project

- Project: `relay` (`rough-bar-93280680`)
- Branch: `production`
- Region: `aws-ap-southeast-1`

`neon deploy` applies `neon.ts` and writes the branch variables to `.env.local`.

## Run locally

```bash
npm install
npx neon deploy
npm run db:migrate
npm run build
npm start
```

Open http://localhost:3002.

## Proof points

- `GET /api/health` performs a real `select 1` and returns `{"ok":true,"database":"up"}`.
- The console sends an event through `POST /api/events`.
- Events are inserted into Neon and read back from the dashboard.
- `npm run build` uses Webpack because the local Windows SWC native binary is invalid; Next falls back to the WASM bindings.

## Neon variables

See `.env.example`. The app uses the pooled `DATABASE_URL` for requests; migrations use `DATABASE_URL_UNPOOLED`.
