export default function StatCard({ label, value, accent = false, hint }) {
  return (
    <div className="border border-forest/10 bg-white p-5">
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
}