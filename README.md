# Relay Event Driven

Reliable webhook delivery showcase. This milestone proves the Neon Postgres link end to end with a Go API and a React console.

## Stack

- Go HTTP API and migration command
- pgxpool against Neon Postgres
- React 19 + Vite console, served by the Go process
- Neon CLI config in neon.ts

## Neon project

- Project: relay (rough-bar-93280680)
- Branch: production
- Region: aws-ap-southeast-1

neon deploy applies neon.ts and writes the branch variables to .env.local.

## Run locally

    npm install
    npm --prefix web install
    npm run db:migrate
    npm run build
    npm start

Open http://localhost:3002.

## GitHub Codespaces

Add these repository Codespaces secrets before opening the Codespace:

- `DATABASE_URL`
- `DATABASE_URL_UNPOOLED`

The devcontainer installs Go/Node dependencies, builds the Go API and Vite console, and exposes port `3002` publicly as `Relay`. The start script launches the Go server on every Codespace start.

Open a Codespace with https://codespaces.new/DavidK4leido5/Relay-Event-Driven.


## Proof points

- GET /api/health runs a real select 1 and returns { ok: true, database: up }.
- The console sends an event through POST /api/events.
- Events are inserted into Neon and read back from the dashboard.
- npm run build runs go build ./... and the Vite production build.

## Neon variables

See .env.example. The Go API uses the pooled DATABASE_URL; migrations use DATABASE_URL_UNPOOLED.
