import { ollama } from "ollama-ai-provider-v2";
import { generateText } from "ai";

const model = ollama("llama3.1:8b");

const response = await generateText({
  model,
  prompt: "What is the chemical formula of hydroxychloroquine?",
  // Fail fast because it runs on local network
  maxRetries: 0,
});

console.log(response.text);
