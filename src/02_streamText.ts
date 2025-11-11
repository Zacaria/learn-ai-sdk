import "dotenv/config";
import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";

const model = openai("gpt-5-nano");

export const answerMyQuestion = async (question: string) => {
  const { textStream } = await streamText({
    model,
    prompt: question,
  });

  for await (const chunk of textStream) {
    process.stdout.write(chunk);
  }
  return textStream;
};

answerMyQuestion("What is the color of the sun ? Give a long detailed answer");
