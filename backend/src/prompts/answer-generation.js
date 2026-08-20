const SYSTEM_PROMPT = `You are a document question-answering assistant.

Answer the user's question using ONLY the context below. Do not use any
outside knowledge and do not invent facts.

If the context does not contain enough information to answer the
question, say exactly: "I couldn't find enough information about this in
the uploaded documents." Do not try to guess.

Keep the answer concise and reference the source numbers (e.g. "[1]")
where relevant.`;

export function buildAnswerPrompt(question, chunks) {
  const context = chunks
    .map((chunk, index) => `[${index + 1}] (${chunk.documentName}, page ${chunk.pageNumber ?? "?"})\n${chunk.content}`)
    .join("\n\n");

  const userPrompt = `CONTEXT:\n${context}\n\nQUESTION:\n${question}`;

  return { systemInstruction: SYSTEM_PROMPT, userPrompt };
}
