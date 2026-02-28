import { Elysia, t } from "elysia";
import { generateText } from "ai";
import { openrouter } from "@openrouter/ai-sdk-provider";
import type { Env } from "../env.js";

export function createCheckRoutes(env: Env) {
  return new Elysia()
    .post("/check", async () => {
      const model = env.DEFAULT_MODEL;
      try {
        const { text } = await generateText({
          model: openrouter(model),
          prompt: "Say hello in one short sentence.",
          maxOutputTokens: 50,
        });

        return { ok: true, model, response: text };
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        return { ok: false, model, error: message };
      }
    }, {
      response: t.Object({
        ok: t.Boolean(),
        model: t.String(),
        response: t.Optional(t.String()),
        error: t.Optional(t.String()),
      }),
      detail: {
        tags: ["Health"],
        summary: "Test AI connection",
        description: "Sends a simple prompt to the configured AI model and returns the response. Use this to verify your OpenRouter API key and model are working.",
      },
    });
}
