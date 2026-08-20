"use client";

import { useState } from "react";
import { api } from "../lib/api";

export default function DocumentUpload({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleUpload(e) {
    e.preventDefault();
    if (!file) {
      setError("Please choose a PDF file first.");
      return;
    }

    setUploading(true);
    setError("");
    try {
      await api.uploadDocument(file);
      setFile(null);
      onUploaded();
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <form onSubmit={handleUpload} className="mb-8">
      <label className="flex items-center gap-4 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-indigo-50/40 dark:hover:bg-indigo-500/5 transition-colors px-6 py-6 cursor-pointer">
        <div className="h-11 w-11 shrink-0 rounded-full bg-indigo-100 dark:bg-indigo-500/15 flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-indigo-600 dark:text-indigo-400" aria-hidden="true">
            <path
              d="M12 16V4m0 0 4 4m-4-4-4 4M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
            {file ? file.name : "Click to choose a PDF"}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Up to 10MB · PDF only</p>
        </div>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0] || null)}
          className="hidden"
        />
      </label>

      <div className="flex items-center gap-3 mt-3">
        <button
          type="submit"
          disabled={uploading || !file}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {uploading ? "Uploading…" : "Upload"}
        </button>
        {error && <span className="text-sm text-rose-600 dark:text-rose-400">{error}</span>}
      </div>
    </form>
  );
}
