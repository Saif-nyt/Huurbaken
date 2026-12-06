import { cn } from "@/lib/utils";

const styles = {
  new: "border-gold/40 bg-gold/15 text-gold-deep",
  under_review: "border-sage/50 bg-sage/25 text-forest",
  contacted: "border-forest/20 bg-forest/10 text-forest",
  viewing_scheduled: "border-[#c3d6ea] bg-[#dbe7f3] text-[#2b4a6f]",
  offer_prepared: "border-gold/40 bg-gold/20 text-gold-deep",
  negotiation: "border-[#e3cfa5] bg-[#f0e2c8] text-[#7a5a24]",
  purchased: "border-[#c2e0cd] bg-[#dcece1] text-[#255c3b]",
  rejected: "border-red-200 bg-red-50 text-red-700",
  archived: "border-stone bg-stone/60 text-muted",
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

export default function StatusBadge({ status }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[0.7rem] font-medium",
        styles[status] ?? styles.archived,
      )}
    >
      {labels[status] ?? status}
    </span>
  );
}