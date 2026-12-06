"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Logo from "@/components/layout/Logo";
import { signOut } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/inquiries", label: "Enquiries" },
];

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleSignOut() {
    await signOut();
    router.replace("/admin/login");
  }

  return (
    <div className="min-h-dvh bg-ivory-dim/50">
      <header className="border-b border-forest/10 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            <Link href="/admin/dashboard" aria-label="Huurbaken admin">
              <Logo variant="dark" className="w-[132px]" />
            </Link>

            <nav className="hidden items-center gap-6 sm:flex" aria-label="Admin">
              {links.map((link) => {
                const active = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "text-sm transition-colors",
                      active
                        ? "font-medium text-forest"
                        : "text-muted hover:text-forest",
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-xs uppercase tracking-[0.14em] text-muted lg:inline">
              Acquisition dashboard
            </span>
            <button
              type="button"
              onClick={handleSignOut}
              className="text-sm text-forest transition-colors hover:text-gold-deep"
            >
              Sign out
            </button>
          </div>
        </div>

        <nav className="flex gap-6 border-t border-forest/10 px-4 py-3 sm:hidden">
          {links.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm",
                  active ? "font-medium text-forest" : "text-muted",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}