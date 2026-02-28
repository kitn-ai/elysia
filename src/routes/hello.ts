import { Elysia, t } from "elysia";

export const helloRoutes = new Elysia()
  .get("/hello/:name", ({ params: { name } }) => ({
    message: `Hello, ${name}!`,
  }), {
    params: t.Object({
      name: t.String({ minLength: 1 }),
    }),
    response: t.Object({
      message: t.String(),
    }),
    detail: {
      tags: ["Example"],
      summary: "Say hello",
      description: "Returns a greeting for the given name",
    },
  });
