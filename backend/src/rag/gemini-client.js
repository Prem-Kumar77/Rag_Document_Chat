import { GoogleGenAI } from "@google/genai";
import env from "../config/env.js";

export const ai = new GoogleGenAI({ apiKey: env.geminiApiKey });

export async function callWithRetry(fn, attempts = 3, delayMs = 1000) {
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      const isTemporary = err.status === 503 || err.status === 429;
      if (!isTemporary || attempt === attempts) throw err;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}
