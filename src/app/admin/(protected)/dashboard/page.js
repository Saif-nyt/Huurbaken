import DashboardView from "@/components/admin/DashboardView";

// The dashboard is auth-gated on the client, so it is intentionally not
// rendered during prerender. Opt this segment out of instant-nav validation.
export const instant = false;

export default function DashboardPage() {
  return <DashboardView />;
}