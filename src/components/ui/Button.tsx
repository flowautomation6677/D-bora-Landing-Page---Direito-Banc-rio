"use client";

import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "ghost";
  className?: string;
  glow?: boolean;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  glow = false,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 px-8 py-4 font-heading font-semibold text-base tracking-wide transition-all duration-300 rounded-md cursor-pointer";

  const variants = {
    primary:
      "bg-brand-gold text-brand-navy shadow-lg hover:bg-brand-gold-light hover:-translate-y-0.5 hover:shadow-xl",
    ghost:
      "bg-transparent border border-brand-gold text-brand-gold hover:bg-brand-gold/10 hover:-translate-y-0.5",
  };

  const classes = `${base} ${variants[variant]} ${glow ? "glow-cta" : ""} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </Link>
    );
  }

  return <button className={classes}>{children}</button>;
}
