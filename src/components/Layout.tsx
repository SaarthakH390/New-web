import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12", className)}>
      {children}
    </div>
  );
}

export function Section({
  id,
  children,
  className,
  bordered = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 md:py-24 lg:py-28",
        bordered && "border-t border-border",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function Eyebrow({
  index,
  label,
  className,
}: {
  index?: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2.5 type-meta text-muted-foreground", className)}>
      <span className="inline-block h-1.5 w-1.5 bg-accent" aria-hidden="true" />
      {index ? <span className="text-foreground">{index}</span> : null}
      {index ? <span aria-hidden="true">/</span> : null}
      <span>{label}</span>
    </div>
  );
}

interface ActionLinkProps {
  to: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  cursorLabel?: string;
  className?: string;
}

const buttonVariants = {
  primary:
    "bg-foreground text-background hover:bg-accent hover:text-accent-foreground border border-transparent",
  secondary:
    "bg-transparent text-foreground border border-border-strong hover:border-accent hover:text-accent-text",
  ghost: "bg-transparent text-foreground hover:text-accent-text px-0",
};

export function ActionLink({
  to,
  children,
  variant = "primary",
  cursorLabel = "EXPLORE",
  className,
}: ActionLinkProps) {
  return (
    <Link
      to={to}
      data-cursor={cursorLabel}
      className={cn(
        "group inline-flex items-center justify-center gap-2.5 rounded-[2px] px-5 py-3 text-sm font-medium tracking-tight transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent",
        buttonVariants[variant],
        className,
      )}
    >
      <span>{children}</span>
      <ArrowRight
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </Link>
  );
}

export function ExternalActionLink({
  href,
  children,
  variant = "secondary",
  cursorLabel = "OPEN",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  cursorLabel?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor={cursorLabel}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-[2px] px-5 py-3 text-sm font-medium tracking-tight transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent",
        buttonVariants[variant],
        className,
      )}
    >
      <span>{children}</span>
      <ArrowUpRight
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
