import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "whatsapp";
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}

const variants = {
  primary:
    "bg-primary hover:bg-primary-hover active:bg-primary-active text-white shadow-soft hover:-translate-y-1 active:translate-y-0",
  secondary:
    "bg-primary/10 hover:bg-primary/20 active:bg-primary/30 text-primary",
  whatsapp:
    "bg-[#25D366] hover:bg-[#1ebc57] active:bg-[#17a248] text-white shadow-lg hover:shadow-xl hover:-translate-y-1 active:translate-y-0",
};

const sizes = {
  sm: "px-4 py-2 text-sm gap-1.5",
  md: "px-5 py-3 text-base gap-2",
  lg: "px-6 py-4 text-base gap-2",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  external = false,
  ariaLabel,
}: ButtonProps) {
  const baseStyles =
    "flex items-center justify-center font-bold rounded-full transition-all duration-200 tracking-wide uppercase focus-visible";

  return (
    <Link
      href={href}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}
