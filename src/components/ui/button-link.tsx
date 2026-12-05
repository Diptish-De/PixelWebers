import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "solid" | "ghost";
export type ButtonIcon = "arrow" | "down" | "external" | "none" | ReactNode;

/** The label rolls up on hover: a second copy (hidden from assistive tech) slides into place. */
export function RollLabel({ children }: { children: ReactNode }) {
  return (
    <span className="btn-roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

/** Label + round icon "dot". Shared by links and real <button>s so they look identical. */
export function ButtonInner({ children, icon = "arrow" }: { children: ReactNode; icon?: ButtonIcon }) {
  let glyph: ReactNode = null;
  if (icon === "arrow") glyph = <ArrowRight strokeWidth={1.75} />;
  else if (icon === "down") glyph = <ArrowDown className="no-turn" strokeWidth={1.75} />;
  else if (icon === "external") glyph = <ArrowUpRight className="no-turn" strokeWidth={1.75} />;
  else if (icon !== "none") glyph = icon;
  return (
    <>
      <RollLabel>{children}</RollLabel>
      {glyph ? (
        <span className="btn-dot" aria-hidden="true">
          {glyph}
        </span>
      ) : null}
    </>
  );
}

type Props = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: ButtonIcon;
  className?: string;
  external?: boolean;
} & Omit<ComponentProps<"a">, "href" | "children" | "className">;

/** Pill button link. Solid = primary action; ghost = secondary. */
export function ButtonLink({
  href,
  children,
  variant = "solid",
  icon = "arrow",
  className,
  external,
  ...rest
}: Props) {
  const classes = cn("btn", variant === "solid" ? "btn-solid" : "btn-ghost", icon === "none" && "pr-6", className);
  const inner = <ButtonInner icon={icon}>{children}</ButtonInner>;

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {inner}
    </Link>
  );
}
