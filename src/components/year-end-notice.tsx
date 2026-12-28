import type { ReactNode } from "react";

/**
 * The API judges facilities by the year-end and New Year days off it can read
 * out of the source's free text, but not every facility lists them, and they
 * move from year to year, so some are shown as open while closed. Shown on
 * the dates of isYearEnd().
 */
export default function YearEndNotice({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div role="note" className={`rounded-xl border border-warning-border bg-warning-surface px-4 py-3 leading-relaxed ${className}`}>
      <p className="font-bold text-warning">年末年始は、休みの施設が多くあります</p>
      <p className="mt-1">{children}</p>
    </div>
  );
}
