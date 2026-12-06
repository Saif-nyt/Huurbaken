"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSession } from "@/lib/auth-client";

/**
 * Client-side guard for the admin experience. This only controls what renders;
 * the backend independently authorises every admin API call.
 */
export default function AuthGuard({ children }) {
  const router = useRouter();
  const { data, isPending } = useSession();

  useEffect(() => {
    if (!isPending && !data?.user) {
      router.replace("/admin/login");
    }
  }, [isPending, data, router]);

  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-muted">
        Checking session…
      </div>
    );
  }

  if (!data?.user) return null;

  if (data.user.role !== "admin") {
    return (
      <div className="mx-auto max-w-lg border border-red-200 bg-red-50 p-6 text-sm text-red-800">
        This account does not have administrator access.
      </div>
    );
  }

  return children;
}