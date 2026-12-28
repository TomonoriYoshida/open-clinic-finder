import type { ReactNode } from "react";

/**
 * The year-end and New Year days off are not part of the hours facilities are
 * judged by (the source lists them as free text), so many are shown as open
 * while closed. Shown on the dates of isYearEnd().
 */
export default function YearEndNotice({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div role="note" className={`rounded-xl border border-warning-border bg-warning-surface px-4 py-3 leading-relaxed ${className}`}>
      <p className="font-bold text-warning">年末年始は、休みの施設が多くあります</p>
      <p className="mt-1">{children}</p>
    </div>
  );
}
