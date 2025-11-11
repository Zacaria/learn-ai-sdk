import { openaiModel } from "../_shared/models";
import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { generateText, ModelMessage } from "ai";
import { once } from "node:events";

const model = openaiModel;

export const startServer = async () => {
  const app = new Hono();

  app.post("/api/get-completions", async (ctx) => {
    const messages: ModelMessage[] = await ctx.req.json();
    const result = await generateText({
      model,
      messages,
    });

    return ctx.json(result.response.messages);
  });

  const server = serve({
    fetch: app.fetch,
    port: 4317,
    hostname: "0.0.0.0",
  });

  await once(server, "listening");

  console.log(`Server is running on http://localhost:4317`);

  return server;
};

const messagesToSend: ModelMessage[] = [
  {
    role: "user",
    content: "What is the capital of Wales?",
  },
];

await startServer();

const response = await fetch("http://localhost:4317/api/get-completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(messagesToSend),
});

const newMessages = (await response.json()) as ModelMessage[];

const allMessages = [...messagesToSend, ...newMessages];

console.dir(allMessages, { depth: null });
