import Link from "next/link";

export default function StatCard({ label, value, accent = false, hint, href }) {
  const content = (
    <div className="border border-forest/10 bg-white p-5 transition-colors group-hover:border-forest/25 group-focus-visible:border-terracotta">
      <p className="text-[0.63rem] font-semibold uppercase tracking-[0.18em] text-muted">
        {label}
      </p>
      <p
        className={
          accent
            ? "mt-3 font-serif text-3xl text-terracotta-deep"
            : "mt-3 font-serif text-3xl text-forest"
        }
      >
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="group block focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
    >
      {content}
    </Link>
  );
}