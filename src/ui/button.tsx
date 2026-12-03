import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  children: ReactNode;
  size?: ButtonSize;
  variant?: ButtonVariant;
  className?: string;
  href?: string;
}

const variants: Record<ButtonVariant, string> = {
  primary: "bg-cyan-300 text-slate-950 hover:bg-cyan-200 focus-visible:ring-cyan-300",
  secondary: "bg-white/10 text-white hover:bg-white/15 focus-visible:ring-white/50",
  outline: "border border-cyan-200/50 text-cyan-100 hover:bg-cyan-200/10 focus-visible:ring-cyan-300",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base",
};

export function Button({
  children,
  size = "md",
  variant = "primary",
  className = "",
  href,
  disabled = false,
  type = "button",
  ...props
}: ButtonProps) {
  const styles = [
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
    sizes[size],
    variants[variant],
    disabled ? "cursor-not-allowed opacity-50" : "",
    className,
  ].filter(Boolean).join(" ");

  if (href) {
    if (disabled) {
      return <span aria-disabled="true" className={styles}>{children}</span>;
    }
    return <Link href={href} className={styles}>{children}</Link>;
  }

  return (
    <button {...props} type={type} disabled={disabled} className={styles}>
      {children}
    </button>
  );
}
