"use client";

import { api } from "../lib/api";

const STATUS_STYLES = {
  READY: {
    dot: "bg-emerald-500",
    text: "text-emerald-700 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
  },
  PROCESSING: {
    dot: "bg-amber-500 animate-pulse",
    text: "text-amber-700 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-500/10",
  },
  FAILED: {
    dot: "bg-rose-500",
    text: "text-rose-700 dark:text-rose-400",
    bg: "bg-rose-50 dark:bg-rose-500/10",
  },
};

export default function DocumentList({ documents, onDeleted }) {
  async function handleDelete(id) {
    if (!confirm("Delete this document?")) return;
    await api.deleteDocument(id);
    onDeleted();
  }

  if (documents.length === 0) {
    return (
      <div className="text-center py-14 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900">
        <p className="text-sm text-slate-500 dark:text-slate-400">No documents yet — upload a PDF to get started.</p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 overflow-hidden">
      {documents.map((doc) => {
        const style = STATUS_STYLES[doc.status] || STATUS_STYLES.PROCESSING;
        return (
          <li key={doc.id} className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-9 w-9 shrink-0 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true">
                  <path
                    d="M6 3.5h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <path d="M14 3.5V7a1 1 0 0 0 1 1h3.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">{doc.originalName}</p>
                {doc.status === "FAILED" && doc.errorMessage && (
                  <p className="text-xs text-rose-600 dark:text-rose-400 mt-0.5">{doc.errorMessage}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${style.bg} ${style.text}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                {doc.status}
              </span>
              <button
                onClick={() => handleDelete(doc.id)}
                aria-label="Delete document"
                className="text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:text-slate-500 dark:hover:text-rose-400 dark:hover:bg-rose-500/10 rounded-lg p-1.5 transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path
                    d="M6 7h12M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-8 0 .6 12.3a1 1 0 0 0 1 .95h4.8a1 1 0 0 0 1-.95L17 7"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
