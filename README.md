# Elysia Starter Template

A production-ready [Elysia](https://elysiajs.com) + OpenAPI + Scalar starter template for Bun. Pre-wired for [kitn](https://kitn.ai) AI agents.

## Quick Start

```bash
bun create kitn-ai/elysia my-app
cd my-app
cp .env.example .env    # Add your OpenRouter API key
bun dev
```

Open [http://localhost:4000/openapi](http://localhost:4000/openapi) for the interactive API documentation.

## What's Included

- **[Elysia](https://elysiajs.com)** with built-in OpenAPI generation and TypeBox schemas
- **[Scalar](https://scalar.com)** API docs at `/openapi` via `@elysiajs/openapi`
- **[OpenRouter](https://openrouter.ai)** AI provider with connection test at `POST /check`
- **[@t3-oss/env-core](https://env.t3.gg)** for type-safe environment variables
- **kitn-ready** stub — run `kitn init` to add AI agents

## Routes

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | Health check |
| GET | `/hello/:name` | Sample route with TypeBox schema |
| POST | `/check` | Test AI model connection |
| GET | `/openapi` | Scalar API documentation |
| GET | `/openapi/json` | OpenAPI JSON spec |
| * | `/api/*` | kitn AI routes (stub until `kitn init`) |

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `PORT` | No | `4000` | Server port |
| `NODE_ENV` | No | `development` | Environment |
| `OPENROUTER_API_KEY` | **Yes** | — | [Get one here](https://openrouter.ai/keys) |
| `DEFAULT_MODEL` | No | `openai/gpt-4o-mini` | AI model for `/check` |

## Adding kitn AI Agents

```bash
bun add -g @kitn/cli        # Install the CLI
kitn init                    # Set up kitn in src/ai/
```

Then replace `src/ai.ts` with:

```ts
export { ai } from "@kitn/plugin";
```

Your AI routes are now live at `/api`. Add agents with:

```bash
kitn add weather-agent
```

## Scripts

```bash
bun dev          # Start with hot reload
bun start        # Start production server
bun run typecheck  # TypeScript type checking
```
