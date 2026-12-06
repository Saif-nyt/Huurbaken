import Link from "next/link";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[2px] text-center font-medium tracking-wide transition-colors duration-300 disabled:pointer-events-none disabled:opacity-60";

const sizes = {
  sm: "h-10 px-4 text-xs",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-8 text-sm",
};

const variants = {
  primary: "bg-forest text-ivory hover:bg-forest-soft",
  gold: "bg-gold text-forest-deep hover:bg-gold-deep hover:text-ivory",
  outline:
    "border border-forest/25 text-forest hover:border-forest hover:bg-forest hover:text-ivory",
  outlineLight:
    "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-forest",
  ghost: "text-forest hover:text-gold-deep",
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