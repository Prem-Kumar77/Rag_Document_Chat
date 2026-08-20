
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

import prisma from "../db/prisma.js";
import { AppError } from "../middleware/error-handler.js";
import { extractTextFromPdf } from "../rag/pdf-loader.js";
import { splitIntoChunks } from "../rag/chunker.js";
import { createEmbedding, saveChunkWithEmbedding } from "../rag/embeddings.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.join(__dirname, "..", "..", "uploads");

export async function uploadDocument(userId, file) {
  if (!file) {
    throw new AppError("Please upload a PDF file.");
  }

  const document = await prisma.document.create({
    data: {
      userId,
      filename: file.filename,
      originalName: file.originalname,
      status: "PROCESSING",
    },
  });


  try {
    await processDocument(document.id, file.path);
    await prisma.document.update({ where: { id: document.id }, data: { status: "READY" } });
  } catch (err) {
    console.error(`Failed to process document ${document.id}:`, err);
    await prisma.document.update({
      where: { id: document.id },
      data: { status: "FAILED", errorMessage: "Could not process this PDF." },
    });
  }

  return prisma.document.findUnique({ where: { id: document.id } });
}

async function processDocument(documentId, filePath) {
  const pages = await extractTextFromPdf(filePath);
  const chunks = splitIntoChunks(pages);

  if (chunks.length === 0) {
    throw new Error("No extractable text found in PDF.");
  }

  for (const chunk of chunks) {
    const embedding = await createEmbedding(chunk.content);
    await saveChunkWithEmbedding({
      documentId,
      content: chunk.content,
      chunkIndex: chunk.chunkIndex,
      pageNumber: chunk.pageNumber,
      embedding,
    });
  }
}

export async function listDocuments(userId) {
  return prisma.document.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function getDocument(userId, documentId) {
  const document = await prisma.document.findUnique({ where: { id: documentId } });

  if (!document || document.userId !== userId) {
    throw new AppError("Document was not found.", 404);
  }

  return document;
}

export async function deleteDocument(userId, documentId) {
  const document = await getDocument(userId, documentId);

  await prisma.document.delete({ where: { id: documentId } });

  fs.unlink(path.join(uploadsDir, document.filename), () => { });

  return { message: "Document deleted." };
}
