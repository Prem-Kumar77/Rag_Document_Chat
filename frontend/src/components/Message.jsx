import Sources from "./Sources";

export default function Message({ role, content, sources }) {
  const isUser = role === "user";

  return (
    <div className={`flex items-end gap-2.5 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="h-7 w-7 shrink-0 rounded-full bg-indigo-600 flex items-center justify-center text-white text-[11px] font-semibold">
          AI
        </div>
      )}
      <div
        className={`max-w-md rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "bg-indigo-600 text-white rounded-br-md"
            : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-bl-md shadow-sm"
        }`}
      >
        <p className="whitespace-pre-wrap">{content}</p>
        {!isUser && <Sources sources={sources} />}
      </div>
    </div>
  );
}
