import { smallLocalModel } from "../_shared/models";
import { tool, generateText } from "ai";
import { z } from "zod";

const model = smallLocalModel;

const inputSchema = z.object({
  msg: z.string().describe("The message to log to the console."),
});
const logToConsoleTool = tool({
  inputSchema: inputSchema,
  description: "Log a message to the console.",
  execute: async (input: { msg: string }) => {
    console.log(input.msg);
    return input.msg;
  },
});

const logToConsole = async (prompt: string) => {
  const { steps } = await generateText({
    model,
    prompt,
    tools: {
      logToConsole: logToConsoleTool,
    },
  });
  return steps;
};
const result = await logToConsole(
  "What is the chemical formula of hydroxychloroquine?"
);
console.dir(result, { depth: null });
