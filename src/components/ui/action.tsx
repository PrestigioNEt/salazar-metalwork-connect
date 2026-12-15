import { cva, type VariantProps } from "class-variance-authority";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const actionStyles = cva(
  "inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-3 rounded-sm px-5 py-3 text-center font-display text-xs font-semibold uppercase tracking-[0.11em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-paper hover:text-graphite",
        dark: "bg-graphite text-paper hover:bg-primary hover:text-primary-foreground",
        outline: "border border-line-light bg-transparent text-foreground hover:border-primary hover:text-foreground",
        light: "border border-line-dark bg-transparent text-paper hover:border-primary hover:text-primary",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type ActionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof actionStyles> & { children: ReactNode; showArrow?: boolean };

export function ActionLink({ children, className, variant, showArrow = true, ...props }: ActionLinkProps) {
  return (
    <a className={cn(actionStyles({ variant }), className)} {...props}>
      <span>{children}</span>
      {showArrow ? <ArrowUpRight aria-hidden="true" className="size-4" /> : null}
    </a>
  );
}

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof actionStyles> & { children: ReactNode };

export function ActionButton({ children, className, variant, type = "button", ...props }: ActionButtonProps) {
  return (
    <button type={type} className={cn(actionStyles({ variant }), className)} {...props}>
      {children}
    </button>
  );
}
