import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "dark" | "outline";
type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand text-white hover:bg-brand-strong shadow-[0_12px_30px_rgba(0,73,135,0.22)]",
  secondary: "bg-brand-gold text-ink hover:bg-[#e6a61f]",
  ghost: "bg-transparent text-brand hover:bg-brand/10",
  dark: "bg-ink text-white hover:bg-brand-strong",
  outline: "border border-border bg-white text-brand hover:border-brand hover:bg-brand/5",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-3 text-sm",
  md: "min-h-11 px-4 text-sm",
  lg: "min-h-12 px-5 text-base",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-sm font-semibold whitespace-nowrap transition duration-200 disabled:pointer-events-none disabled:opacity-55",
    "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand-gold",
    variants[variant],
    sizes[size],
    className,
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({ variant, size, className, children, ...props }: ButtonProps) {
  return (
    <button className={buttonStyles({ variant, size, className })} {...props}>
      {children}
    </button>
  );
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function ButtonLink({ href, variant, size, className, children, ...props }: ButtonLinkProps) {
  const external = href.startsWith("http");
  const rel = external ? "noopener noreferrer" : props.rel;
  const target = external ? "_blank" : props.target;

  if (external) {
    return (
      <a className={buttonStyles({ variant, size, className })} href={href} rel={rel} target={target} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link className={buttonStyles({ variant, size, className })} href={href} {...props}>
      {children}
    </Link>
  );
}
