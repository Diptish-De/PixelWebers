import { ViewTransition } from "react";

/**
 * Starts the page-to-page view transition. Put one in each page.tsx (not the layout: layouts
 * persist, so enter and exit never fire there).
 *
 * The animation itself runs on the root snapshot (see globals.css), which is always the size of
 * the viewport. Wrapping the whole page instead would capture the page at full height: the home
 * page is ~20,000px tall, past GPU texture limits, and that snapshot comes out blank (a white
 * flash). So this wraps a 1px marker whose enter/exit only tells React that the page swapped.
 */
export function PageTransition() {
  return (
    <ViewTransition enter="page-mark" exit="page-mark" default="none">
      <span aria-hidden="true" className="page-mark" />
    </ViewTransition>
  );
}
