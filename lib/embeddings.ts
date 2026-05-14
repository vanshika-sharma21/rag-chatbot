import { embed, embedMany } from "ai";
import { google } from "@ai-sdk/google";

const embeddingModel = google.textEmbeddingModel("gemini-embedding-001");

export async function generateEmbedding(text: string) {
  const input = text.replace(/\n/g, " ");

  const { embedding } = await embed({
    model: embeddingModel,
    value: input,
  });

  return embedding;
}

export async function generateEmbeddings(texts: string[]) {
  const inputs = texts.map((text) => text.replace(/\n/g, " "));

  const { embeddings } = await embedMany({
    model: embeddingModel,
    values: inputs,
  });

  return embeddings;
}