import { Elysia, t } from "elysia";
import { cors } from "@elysiajs/cors";
import { openapi } from "@elysiajs/openapi";
import { env } from "./env.js";
import { helloRoutes } from "./routes/hello.js";
import { createCheckRoutes } from "./routes/check.js";
import { ai } from "./ai.js";

const app = new Elysia()
  .use(cors())
  .use(openapi({
    provider: "scalar",
    scalar: {
      theme: "purple",
    },
    documentation: {
      info: {
        title: "My App API",
        version: "1.0.0",
        description: "API documentation",
      },
      servers: [
        { url: `http://localhost:${env.PORT}`, description: "Development" },
      ],
    },
  }))

  // Request logging
  .onAfterResponse(({ request, set }) => {
    const s = set.status ?? 200;
    const status = typeof s === "number" ? s : 200;
    const icon = status < 300 ? "\u2713" : status < 400 ? "\u25CB" : "\u2717";
    const url = new URL(request.url);
    console.log(`${icon} ${request.method} ${url.pathname} - ${status}`);
  })

  // Health check
  .get("/", () => ({
    status: "ok",
    timestamp: new Date().toISOString(),
  }), {
    response: t.Object({
      status: t.String(),
      timestamp: t.String(),
    }),
    detail: {
      tags: ["Health"],
      summary: "Health check",
      description: "Check if the service is running",
    },
  })

  // Routes
  .use(helloRoutes)
  .use(createCheckRoutes(env))

  // kitn AI routes (stub until `kitn init` is run)
  .use(new Elysia({ prefix: "/api" }).use(ai.router))

  // Error handler
  .onError(({ error, code, set }) => {
    if (code === "NOT_FOUND") {
      set.status = 404;
      return { error: "Not Found" };
    }
    if (!(error instanceof Error)) return;
    console.error("API Error:", error);
    set.status = 500;
    return {
      error: error.message || "Internal Server Error",
      ...(env.NODE_ENV === "development" && { stack: error.stack }),
    };
  })

  .listen(env.PORT);

console.log("");
console.log("\u2550".repeat(59));
console.log("  My App v1.0.0");
console.log("\u2550".repeat(59));
console.log(`  Server:      http://localhost:${env.PORT}`);
console.log(`  Docs:        http://localhost:${env.PORT}/openapi`);
console.log(`  OpenAPI:     http://localhost:${env.PORT}/openapi/json`);
console.log(`  AI API:      http://localhost:${env.PORT}/api`);
console.log("\u2550".repeat(59));
console.log("");
