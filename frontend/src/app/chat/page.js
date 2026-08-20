"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import ChatBox from "../../components/ChatBox";
import { getToken } from "../../lib/api";

export default function ChatPage() {
  const router = useRouter();

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
    }
  }, [router]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 py-10">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight">Chat</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Ask questions about your uploaded documents.</p>
        </div>
        <ChatBox />
      </main>
    </div>
  );
}
