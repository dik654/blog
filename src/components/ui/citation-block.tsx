import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CitationBlockProps {
  source: string;
  citeKey: number;
  type?: "paper" | "code" | "spec";
  children: ReactNode;
  href?: string;
}

export function CitationBlock({
  source,
  citeKey,
  type = "paper",
  children,
  href,
}: CitationBlockProps) {
  const [open, setOpen] = useState(false);

  const accent = type === "code"
    ? "border-emerald-500/40 bg-emerald-500/5"
    : type === "spec"
      ? "border-violet-500/40 bg-violet-500/5"
      : "border-blue-500/40 bg-blue-500/5";

  const badgeColor = type === "code"
    ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
    : type === "spec"
      ? "bg-violet-500/15 text-violet-400 border-violet-500/30"
      : "bg-blue-500/15 text-blue-400 border-blue-500/30";

  const icon = type === "code" ? "</>" : type === "spec" ? "§" : "\u{1F4C4}";

  return (
    <div className="not-prose my-3" data-citation-block>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`
          flex min-h-11 w-full max-w-full flex-wrap items-center gap-2 px-3 py-1.5
          rounded-lg border text-xs font-medium text-left
          cursor-pointer select-none transition-all duration-200
          ${open ? accent + " border-opacity-100" : "border-border hover:bg-accent"}
        `}
      >
        <span
          className={`
          inline-flex shrink-0 items-center justify-center
          w-6 h-6 rounded-md text-xs font-bold border
          ${badgeColor}
        `}
        >
          {citeKey}
        </span>
        <span className="shrink-0 text-muted-foreground">{icon}</span>
        <span
          className={`min-w-0 flex-1 break-words ${open ? "text-foreground" : "text-muted-foreground"}`}
        >
          {source}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 text-muted-foreground"
        >
          ▾
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className={`mt-2 rounded-lg border-l-4 ${accent} p-4`}>
              {href && (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-400 hover:underline mb-2 block"
                >
                  {href}
                </a>
              )}
              <div
                className={`text-sm leading-relaxed ${type === "code" ? "font-mono" : ""}`}
              >
                {children}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
