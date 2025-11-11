import { embeddingGemmmaModel } from "../_shared/models";
import { embedMany, embed, cosineSimilarity } from "ai";

const values = [
  "Dog",
  "Cat",
  "Mouse",
  "Rabbit",
  "Horse",
  "Elephant",
  "Giraffe",
  "Lion",
  "Tiger",
  "Bear",
];

const { embeddings } = await embedMany({
  model: embeddingGemmmaModel,
  values,
});

const vectorDb = embeddings.map((embedding, index) => ({
  value: values[index],
  embedding,
}));

const searchTerm = await embed({
  model: embeddingGemmmaModel,
  value: "Beaver ",
});

const entries = vectorDb.map((entry) => ({
  value: entry.value,
  similarity: cosineSimilarity(entry.embedding, searchTerm.embedding),
}));

const sortedEntries = entries.sort((a, b) => b.similarity - a.similarity);

console.dir(sortedEntries, { depth: null });
// console.dir(embeddings, { depth: null });
