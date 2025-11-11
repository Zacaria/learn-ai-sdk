import "dotenv/config";
import { generateText, type LanguageModel } from "ai";
import { openai } from "@ai-sdk/openai";
import { bedrock } from "@ai-sdk/amazon-bedrock";

export const ask = async (prompt: string, model: LanguageModel) => {
  const { text } = await generateText({
    model,
    prompt,
  });
  return text;
};

const prompt = `What is the chemical formula of hydroxychloroquine?`;

const openaiModel = openai("gpt-3.5-turbo");
const bedrockModel = bedrock("amazon.nova-pro-v1:0");

console.log("Asking OpenAI...");
const openaiAnswer = await ask(prompt, openaiModel);
console.log("\nOpenAI Answer:", openaiAnswer);

console.log("\nAsking Bedrock...");
const bedrockAnswer = await ask(prompt, bedrockModel);
console.log("\nBedrock Answer:", bedrockAnswer);
