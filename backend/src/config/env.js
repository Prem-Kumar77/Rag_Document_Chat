import dotenv from "dotenv";

dotenv.config();

const env = {
  port: process.env.PORT || 5000,
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET,
  geminiApiKey: process.env.GEMINI_API_KEY,
  geminiChatModel: process.env.GEMINI_CHAT_MODEL || "gemini-flash-lite-latest",
  geminiEmbeddingModel: process.env.GEMINI_EMBEDDING_MODEL || "gemini-embedding-001",
  topK: Number(process.env.TOP_K) || 5,
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:3000",
};

if (!env.jwtSecret) {
  console.warn("Warning: JWT_SECRET is not set. Set it in backend/.env");
}

export default env;
