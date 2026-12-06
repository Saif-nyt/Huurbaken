import { Suspense } from "react";
import AdminShell from "@/components/admin/AdminShell";
import AuthGuard from "@/components/admin/AuthGuard";

export default function ProtectedAdminLayout({ children }) {
  return (
    <AuthGuard>
      <AdminShell>
        {/* The enquiry list reads ?status=… through useSearchParams, which needs
            a suspense boundary under the App Router. */}
        <Suspense fallback={null}>{children}</Suspense>
      </AdminShell>
    </AuthGuard>
  );
}