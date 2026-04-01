# PSYCHED

PSYCHED is a journaling-based mental performance coach built with Next.js, PostgreSQL, and Ollama running locally. Users write a daily entry, add a few self-ratings, and receive a structured psychological read plus a practical coaching response with strong safety guardrails.

## What It Does

- Authenticated journaling with custom email/password auth
- Structured AI analysis before coaching output
- Safety-gated responses for high-risk content
- Dashboard with recent stats, streak, and patterns
- Entry history and per-entry review pages
- Settings for default tone and hard-nosed mode opt-in

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS v4
- PostgreSQL
- Ollama local LLM API
- Zod
- React Hook Form
- Vitest + Testing Library

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy env values:

```bash
cp .env.example .env.local
```

3. Create a PostgreSQL database and run [`database/schema.sql`](./database/schema.sql).

4. Install and start Ollama locally:

```bash
ollama serve
```

5. Pull a model:

```bash
ollama pull gemma3
```

You can also use another local model such as `qwen3`.

6. Fill in these environment variables:

- `DATABASE_URL`
- `OLLAMA_BASE_URL`
- `OLLAMA_MODEL`
- `OLLAMA_ANALYSIS_MODEL`
- `OLLAMA_RESPONSE_MODEL`
- `NEXT_PUBLIC_APP_URL`
- `AUTH_SECRET`

If `OLLAMA_ANALYSIS_MODEL` or `OLLAMA_RESPONSE_MODEL` is blank, the app falls back to `OLLAMA_MODEL`.

7. Start the app:

```bash
npm run dev
```

Open `http://localhost:3000`.

## AI Pipeline

1. A journal entry is saved in `journal_entries`.
2. Stage 1 extracts structured analysis JSON.
3. The result is validated with Zod.
4. Safety logic can override the requested coaching tone.
5. Stage 3 generates structured coaching output.
6. Analysis and coaching data are saved to Postgres.

If the model returns malformed JSON, the app retries once with a repair instruction. If validation still fails, the user gets a safe error message and no partial coaching data is stored.

## Ollama Notes

- Default Ollama URL: `http://localhost:11434`
- Default model in env example: `gemma3`
- You can switch models by changing `OLLAMA_MODEL`
- You can split analysis and response workloads by setting `OLLAMA_ANALYSIS_MODEL` and `OLLAMA_RESPONSE_MODEL`
- Local models can be less reliable than hosted APIs for strict JSON, so the app enforces schema validation and retry logic server-side

## Safety

This product is a coaching and self-reflection tool. It is not therapy, diagnosis, or crisis support. If serious risk flags are detected, the app avoids tough-love coaching and instead returns a supportive response that encourages reaching out to trusted support or emergency/crisis resources.

## Scripts

- `npm run dev` - start local dev server
- `npm run build` - build production app
- `npm run start` - run production build
- `npm run lint` - run ESLint
- `npm run test` - run Vitest once

## Deployment Notes

- Vercel is the intended Next.js host.
- PostgreSQL handles auth-backed user data and journaling records.
- Keep auth and database secrets server-side only.
- Local Ollama usage avoids shipping third-party API keys to the app runtime.

## Screenshots

Add screenshots here after local setup:

- Login
- Dashboard
- New Journal Entry
- Entry Detail
- Settings
