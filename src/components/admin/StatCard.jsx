export default function StatCard({ label, value, accent = false }) {
  return (
    <div className="border border-forest/10 bg-white p-5">
      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted">
        {label}
      </p>
      <p
        className={
          accent
            ? "mt-3 font-serif text-3xl text-gold-deep"
            : "mt-3 font-serif text-3xl text-forest"
        }
      >
        {value}
      </p>
    </div>
  );
}