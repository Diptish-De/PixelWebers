import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "solid" | "ghost";
export type ButtonIcon = "arrow" | "down" | "external" | "none" | ReactNode;

/** The icon that follows a button's label. Shared by links and real <button>s. */
export function ButtonIconGlyph({ icon = "arrow" }: { icon?: ButtonIcon }) {
  if (icon === "none") return null;
  if (icon === "arrow") return <ArrowRight strokeWidth={1.75} aria-hidden="true" />;
  if (icon === "down") return <ArrowDown className="no-move" strokeWidth={1.75} aria-hidden="true" />;
  if (icon === "external") return <ArrowUpRight className="no-move" strokeWidth={1.75} aria-hidden="true" />;
  return <>{icon}</>;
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
  const classes = cn("btn", variant === "solid" ? "btn-solid" : "btn-ghost", className);
  const inner = (
    <>
      {children}
      <ButtonIconGlyph icon={icon} />
    </>
  );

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
