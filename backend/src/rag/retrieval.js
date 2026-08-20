import prisma from "../db/prisma.js";
import env from "../config/env.js";

export async function searchSimilarChunks(userId, questionEmbedding, topK = env.topK) {
  const vectorLiteral = `[${questionEmbedding.join(",")}]`;

  const chunks = await prisma.$queryRaw`
    SELECT
    dc.id,
    dc.content,
    dc."chunkIndex",
    dc."pageNumber",
    d."originalName" AS "documentName",
    dc.embedding <=> ${vectorLiteral}::vector AS distance
    FROM document_chunks dc
    JOIN documents d ON dc."documentId" = d.id
    WHERE d."userId" = ${userId} and d.status = 'READY'
    ORDER BY distance ASC
    LIMIT ${topK}
  `;

  return chunks;
}
