import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { HeroStage, type HeroWorld } from "./hero-stage";

/** Each project lends the hero its typeface and palette, then the studio takes a turn.
 * Colours live in globals.css under "HERO WORLDS", keyed by the project's `art`. */
const worlds: HeroWorld[] = [
  ...projects.map((p) => ({ key: p.art, name: p.name, href: `/work/${p.slug}`, link: `See the ${p.name} project` })),
  { key: "pixelwebers", name: siteConfig.name, href: "/work", link: "See all projects" },
];

export function Hero() {
  return (
    <HeroStage worlds={worlds}>
      <p className="t-lead col-span-4 max-w-[38ch] md:col-span-12 lg:col-span-6">
        An independent, two-person studio in {siteConfig.location.country}. We design and build brands, websites
        and digital products for people ready to stand apart.
      </p>
      <div className="col-span-4 flex flex-wrap gap-3 md:col-span-12 lg:col-span-5 lg:col-start-8 lg:justify-end">
        <ButtonLink href="/#work" variant="ghost" icon="down">
          See the work
        </ButtonLink>
        <ButtonLink href={siteConfig.cta.href}>{siteConfig.cta.label}</ButtonLink>
      </div>
    </HeroStage>
  );
}
