export default function Sources({ sources }) {
  if (!Array.isArray(sources) || sources.length === 0) return null;

  return (
    <div className="mt-4 border-t border-slate-200/80 pt-3 dark:border-slate-700/80">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        Sources
      </p>

      <ul className="space-y-1.5">
        {sources.map((source, index) => (
          <li
            key={source.id ?? `${source.documentName}-${source.pageNumber ?? index}`}
            className="group flex items-center gap-2 rounded-md px-2 py-1.5 text-xs transition-colors hover:bg-slate-100 dark:hover:bg-slate-800/70"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300"
              aria-hidden="true"
            >
              <path
                d="M6 3.5h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M14 3.5V8h4"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M8 12h8M8 15h6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="min-w-0 flex-1">
              <p
                className="truncate font-medium text-slate-600 dark:text-slate-300"
                title={source.documentName}
              >
                {source.documentName || "Unknown document"}
              </p>

              {source.pageNumber != null && (
                <p className="text-[11px] text-slate-400 dark:text-slate-500">
                  Page {source.pageNumber}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}