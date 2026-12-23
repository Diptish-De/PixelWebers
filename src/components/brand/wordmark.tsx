import { cn } from "@/lib/cn";

/** The RGB subpixel triad: three bars of red, green and blue light. The brand's full stop. */
export function Triad({ className }: { className?: string }) {
  return (
    <span className={cn("triad", className)} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

/**
 * The PixelWebers wordmark: lowercase "pixelwebers" in heavy, slightly condensed Archivo,
 * closed by the RGB triad. On hover the bars step out of line like misaligned subpixels.
 * Size it with font-size; everything scales in em.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "group/wm inline-flex items-baseline font-brand font-extrabold leading-none tracking-[-0.035em] [font-variation-settings:'wdth'_88]",
        className,
      )}
    >
      <span aria-hidden="true">pixelwebers</span>
      <span
        aria-hidden="true"
        className="triad ml-[0.07em] [&>i]:transition-transform [&>i]:duration-500 [&>i]:ease-[var(--ease-out-expo)] group-hover/wm:[&>i:nth-child(1)]:-translate-y-[0.18em] group-hover/wm:[&>i:nth-child(3)]:translate-y-[0.18em]"
      >
        <i />
        <i />
        <i />
      </span>
      <span className="sr-only">PixelWebers</span>
    </span>
  );
}
