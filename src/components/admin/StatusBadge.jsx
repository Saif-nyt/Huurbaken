import { cn } from "@/lib/utils";

const styles = {
  new: "border-terracotta/35 bg-terracotta/10 text-terracotta-deep",
  under_review: "border-sage/60 bg-sage/20 text-forest",
  contacted: "border-forest/20 bg-forest/[0.06] text-forest",
  viewing_scheduled: "border-[#c3d6ea] bg-[#e4eef8] text-[#2b4a6f]",
  offer_prepared: "border-terracotta/35 bg-terracotta/10 text-terracotta-deep",
  negotiation: "border-[#e3cfa5] bg-[#f3e6cc] text-[#7a5a24]",
  purchased: "border-[#c2e0cd] bg-[#e1f0e7] text-[#255c3b]",
  rejected: "border-red-200 bg-red-50 text-red-700",
  archived: "border-stone bg-stone/60 text-muted",
};

const dots = {
  new: "bg-terracotta",
  under_review: "bg-sage",
  contacted: "bg-forest",
  viewing_scheduled: "bg-[#2b4a6f]",
  offer_prepared: "bg-terracotta",
  negotiation: "bg-[#b8912f]",
  purchased: "bg-[#2f7a4d]",
  rejected: "bg-red-500",
  archived: "bg-muted",
};

const labels = {
  new: "New",
  under_review: "Under review",
  contacted: "Contacted",
  viewing_scheduled: "Viewing",
  offer_prepared: "Offer",
  negotiation: "Negotiation",
  purchased: "Purchased",
  rejected: "Rejected",
  archived: "Archived",
};

export default function StatusBadge({ status, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[0.7rem] font-medium",
        styles[status] ?? styles.archived,
        className,
      )}
    >
      <span
        aria-hidden
        className={cn("h-1.5 w-1.5 rounded-full", dots[status] ?? dots.archived)}
      />
      {labels[status] ?? status}
    </span>
  );
}