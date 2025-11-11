import "dotenv/config";
import { openai } from "@ai-sdk/openai";
import { bedrock } from "@ai-sdk/amazon-bedrock";
import { ollama } from "ollama-ai-provider-v2";

export const openaiModel = openai("gpt-5-mini");
export const graniteModel = ollama("granite3-dense:2b");
export const bedrockModel = bedrock("amazon.nova-pro-v1:0");
export const smallLocalModel = ollama("llama3.1:8b");
export const mistralLocalModel = ollama("mistral:latest");
export const deepseekLocalModel = ollama("deepseek-r1:8b");
export const qwenVisionLocalModel = ollama("qwen3-vl:4b");
export const llavaLocalModel = ollama("llava:latest");

export const embeddingGemmmaModel = ollama.textEmbeddingModel(
  "embeddinggemma:300m"
);
