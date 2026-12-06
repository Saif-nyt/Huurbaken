import AdminShell from "@/components/admin/AdminShell";
import AuthGuard from "@/components/admin/AuthGuard";

export default function ProtectedAdminLayout({ children }) {
  return (
    <AuthGuard>
      <AdminShell>{children}</AdminShell>
    </AuthGuard>
  );
}