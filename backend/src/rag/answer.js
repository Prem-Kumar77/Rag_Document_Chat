import env from "../config/env.js";
import { buildAnswerPrompt } from "../prompts/answer-generation.js";
import { ai, callWithRetry } from "./gemini-client.js";

export async function generateAnswer(question, chunks) {
  const { systemInstruction, userPrompt } = buildAnswerPrompt(question, chunks);

  const response = await callWithRetry(() =>
    ai.models.generateContent({
      model: env.geminiChatModel,
      contents: userPrompt,
      config: { systemInstruction, temperature: 0.2 },
    })
  );

  return response.text;
}
