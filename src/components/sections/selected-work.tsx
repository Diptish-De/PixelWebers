import Link from "next/link";
import { projects } from "@/data/projects";
import { WorkSlider } from "./work-slider";

export function SelectedWork() {
  return (
    <section id="work" data-nav="work" aria-labelledby="work-title" className="pb-[clamp(2rem,4vw,3.5rem)]">
      <div className="shell flex items-baseline justify-between gap-6 pb-6 pt-5">
        <h2 id="work-title" className="t-h3">
          Selected work
        </h2>
        <p className="t-label hidden text-fg-muted md:block">Self-initiated concepts, each labelled as one</p>
        <Link href="/work" className="t-label link-static">
          All projects
        </Link>
      </div>
      <WorkSlider projects={projects} />
    </section>
  );
}
