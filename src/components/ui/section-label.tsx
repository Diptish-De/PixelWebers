import { Triad } from "@/components/brand/wordmark";
import { cn } from "@/lib/cn";

/** "▮▮▮ 02 —— Services": the small mono label that opens each section. */
export function SectionLabel({
  index,
  children,
  className,
}: {
  index?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("t-label flex items-center gap-3 text-fg", className)} data-reveal="fade">
      <Triad className="text-[0.95rem]" />
      {index ? <span className="tabular-nums text-fg-muted">{index}</span> : null}
      {index ? <span className="h-px w-8 bg-current opacity-30" aria-hidden="true" /> : null}
      <span>{children}</span>
    </p>
  );
}
