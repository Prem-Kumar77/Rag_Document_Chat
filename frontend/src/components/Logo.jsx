export default function Logo({ size = "md" }) {
  const dims = size === "lg" ? "h-12 w-12" : "h-8 w-8";
  const textSize = size === "lg" ? "text-2xl" : "text-lg";

  return (
    <div className="flex items-center gap-2.5">
      <div className={`${dims} shrink-0 rounded-xl bg-indigo-600 flex items-center justify-center shadow-sm`}>
        <svg viewBox="0 0 24 24" fill="none" className="h-[58%] w-[58%]" aria-hidden="true">
          <path
            d="M6 3.5h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1Z"
            stroke="white"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M14 3.5V7a1 1 0 0 0 1 1h3.5" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8 13h8M8 16.5h5" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>
      <span className={`${textSize} font-semibold tracking-tight text-slate-900 dark:text-slate-100`}>DocChat</span>
    </div>
  );
}
