/** Tiny className joiner — avoids pulling in a dependency for one function. */
export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(" ");
}
