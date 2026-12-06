import Link from "next/link";
import { cn } from "@/lib/utils";

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-[2px] text-center font-medium tracking-wide transition-all duration-300 disabled:pointer-events-none disabled:opacity-60";

const sizes = {
  sm: "h-[2.65rem] px-4 text-xs",
  md: "h-12 px-6 text-sm",
  lg: "h-[3.35rem] px-8 text-sm",
};

const variants = {
  // Terracotta — reserved for the primary conversion action.
  accent:
    "bg-terracotta-deep text-white shadow-[0_18px_34px_-24px_rgba(217,107,39,0.9)] hover:bg-terracotta-ink",
  primary: "bg-forest text-ivory hover:bg-forest-soft",
  outline:
    "border border-forest/25 text-forest hover:border-forest hover:bg-forest hover:text-ivory",
  outlineLight:
    "border border-ivory/35 text-ivory hover:border-ivory hover:bg-ivory hover:text-forest",
  ghost: "text-forest hover:text-terracotta-deep",
  // Aliases kept so older call sites keep working.
  gold: "bg-terracotta text-white hover:bg-terracotta-deep",
  outlineAccent:
    "border border-terracotta-deep/55 text-terracotta-deep hover:bg-terracotta-deep hover:border-terracotta-deep hover:text-white",
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}) {
  const classes = cn(base, sizes[size], variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
