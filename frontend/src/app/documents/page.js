"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import DocumentUpload from "../../components/DocumentUpload";
import DocumentList from "../../components/DocumentList";
import { api, getToken } from "../../lib/api";

export default function DocumentsPage() {
  const router = useRouter();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDocuments = useCallback(async () => {
    const result = await api.listDocuments();
    setDocuments(result.documents);
  }, []);

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }
    loadDocuments().finally(() => setLoading(false));
  }, [loadDocuments, router]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 py-10">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight">Your documents</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Upload a PDF, wait for it to finish processing, then ask questions about it in Chat.
          </p>
        </div>

        <DocumentUpload onUploaded={loadDocuments} />

        {loading ? (
          <div className="space-y-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-16 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse" />
            ))}
          </div>
        ) : (
          <DocumentList documents={documents} onDeleted={loadDocuments} />
        )}
      </main>
    </div>
  );
}
