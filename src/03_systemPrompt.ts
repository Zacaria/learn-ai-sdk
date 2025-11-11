import "dotenv/config";
import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";

const model = openai("gpt-3.5-turbo");

export const answerMyQuestion = async (question: string) => {
  const result = await generateText({
    model,
    prompt: question,
    system:
      `You are a helpful assistant.` + `Be concise and do not repeat yourself.`,
  });
  return result.text;
};

answerMyQuestion("What is the chemical formula of hydroxychloroquine?").then(
  console.log
);
