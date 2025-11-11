import "dotenv/config";
import { bedrock } from "@ai-sdk/amazon-bedrock";
import { generateText } from "ai";

const bedrockModel = bedrock("amazon.nova-micro-v1:0");

export const answerMyQuestion = async (question: string) => {
  const result = await generateText({
    model: bedrockModel,
    prompt: question,
  });
  return result.text;
};

answerMyQuestion("What is the chemical formula of hydroxychloroquine?").then(
  console.log
);
