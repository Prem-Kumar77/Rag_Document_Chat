import { AppError } from "../middleware/error-handler.js";
import { createEmbedding } from "../rag/embeddings.js";
import { searchSimilarChunks } from "../rag/retrieval.js";
import { generateAnswer } from "../rag/answer.js";

export async function answerQuestion(userId, question) {
  if (!question || !question.trim()) {
    throw new AppError("Please provide a question.");
  }


  const questionEmbedding = await createEmbedding(question);

  const relevantChunks = await searchSimilarChunks(userId, questionEmbedding);

  if (relevantChunks.length === 0) {
    return {
      answer: "I couldn't find enough information about this in the uploaded documents.",
      sources: [],
    };
  }

  const answer = await generateAnswer(question, relevantChunks);

  const sources = relevantChunks.map((chunk) => ({
    documentName: chunk.documentName,
    pageNumber: chunk.pageNumber,
    chunkIndex: chunk.chunkIndex,
  }));

  return { answer, sources };
}
