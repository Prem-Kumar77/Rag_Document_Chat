"use client";

import { useState } from "react";
import Message from "./Message";
import { api } from "../lib/api";

export default function ChatBox() {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState("");

  async function handleAsk(e) {
    e.preventDefault();
    if (!question.trim()) return;

    const userMessage = { role: "user", content: question };
    setMessages((prev) => [...prev, userMessage]);
    setQuestion("");
    setAsking(true);
    setError("");

    try {
      const result = await api.askQuestion(userMessage.content);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: result.answer, sources: result.sources },
      ]);
    } catch (err) {
      setError(err.message);
    } finally {
      setAsking(false);
    }
  }

  return (
    <div className="flex flex-col h-[70vh] rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center gap-2 text-slate-400 dark:text-slate-600">
            <svg viewBox="0 0 24 24" fill="none" className="h-9 w-9" aria-hidden="true">
              <path
                d="M21 12a8 8 0 1 1-3.3-6.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path d="M21 4v5h-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="12" r="1.2" fill="currentColor" />
              <circle cx="13" cy="12" r="1.2" fill="currentColor" />
            </svg>
            <p className="text-sm">Ask a question about your uploaded documents.</p>
          </div>
        )}

        {messages.map((message, index) => (
          <Message key={index} {...message} />
        ))}

        {asking && (
          <div className="flex items-end gap-2.5">
            <div className="h-7 w-7 shrink-0 rounded-full bg-indigo-600 flex items-center justify-center text-white text-[11px] font-semibold">
              AI
            </div>
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl rounded-bl-md px-4 py-3.5 shadow-sm">
              <div className="flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-600 animate-bounce [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-600 animate-bounce [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-600 animate-bounce" />
              </div>
            </div>
          </div>
        )}
      </div>

      {error && <p className="px-5 pb-2 text-sm text-rose-600 dark:text-rose-400">{error}</p>}

      <form onSubmit={handleAsk} className="flex items-center gap-2.5 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question…"
          className="flex-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg px-3.5 py-2.5 text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
        />
        <button
          type="submit"
          disabled={asking || !question.trim()}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Ask
        </button>
      </form>
    </div>
  );
}
