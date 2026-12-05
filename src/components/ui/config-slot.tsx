import { isDev } from "@/lib/config";
import { cn } from "@/lib/cn";

/**
 * Marks a piece of brand information that still needs to be filled in
 * `src/config/site.ts`. Visible in development only — renders nothing in production.
 */
export function ConfigSlot({ label, className }: { label: string; className?: string }) {
  if (!isDev) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border border-dashed border-current px-2 py-1 font-display text-[0.6875rem] font-medium uppercase tracking-[0.08em] opacity-60",
        className,
      )}
      title="Placeholder — set this value in src/config/site.ts"
    >
      {label} · site.ts
    </span>
  );
}
