import { randomUUID } from "crypto";

import env from "../config/env.js";
import prisma from "../db/prisma.js";
import { ai, callWithRetry } from "./gemini-client.js";

const EMBEDDING_DIMENSIONS = 768;

export async function createEmbedding(text) {
  const response = await callWithRetry(() =>
    ai.models.embedContent({
      model: env.geminiEmbeddingModel,
      contents: [text],
      config: { outputDimensionality: EMBEDDING_DIMENSIONS },
    })
  );

  return response.embeddings[0].values;
}

export async function saveChunkWithEmbedding({ documentId, content, chunkIndex, pageNumber, embedding }) {
  const id = randomUUID();
  const vectorLiteral = `[${embedding.join(",")}]`;

  await prisma.$executeRaw`
    INSERT INTO document_chunks (id, "documentId", content, "chunkIndex", "pageNumber", embedding, "createdAt")
    VALUES (${id}, ${documentId}, ${content}, ${chunkIndex}, ${pageNumber}, ${vectorLiteral}::vector, NOW())
  `;
}
