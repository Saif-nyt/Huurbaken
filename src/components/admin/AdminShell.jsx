"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Logo from "@/components/layout/Logo";
import { signOut } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const links = [
  {
    href: "/admin/dashboard",
    label: "Dashboard",
    hint: "Overview",
    icon: (
      <path
        d="M4 13h6V4H4v9Zm0 7h6v-5H4v5Zm10 0h6v-9h-6v9Zm0-16v5h6V4h-6Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    ),
  },
  {
    href: "/admin/inquiries",
    label: "Enquiries",
    hint: "All submissions",
    icon: (
      <path
        d="M4 6h16M4 12h16M4 18h10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    ),
  },
];

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleSignOut() {
    await signOut();
    router.replace("/admin/login");
  }

  return (
    <div className="min-h-dvh bg-alabaster lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      {/* Desktop sidebar */}
      <aside className="hidden bg-forest text-ivory lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col">
        <div className="border-b border-ivory/10 px-6 py-6">
          <Link href="/admin/dashboard" aria-label="Huurbaken admin">
            <Logo className="h-8" />
          </Link>
          <p className="mt-4 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-ivory/40">
            Acquisition console
          </p>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-6" aria-label="Admin">
          {links.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-[2px] border-l-2 px-3 py-3 text-sm transition-colors",
                  active
                    ? "border-terracotta bg-ivory/[0.06] text-ivory"
                    : "border-transparent text-ivory/60 hover:bg-ivory/[0.04] hover:text-ivory",
                )}
              >
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-[1.05rem] w-[1.05rem]"
                >
                  {link.icon}
                </svg>
                <span className="flex-1">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-ivory/10 px-3 py-5">
          <Link
            href="/nl"
            className="flex items-center gap-3 rounded-[2px] px-3 py-2.5 text-sm text-ivory/60 transition-colors hover:bg-ivory/[0.04] hover:text-ivory"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              className="h-[1.05rem] w-[1.05rem]"
            >
              <path
                d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            View website
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="mt-1 flex w-full items-center gap-3 rounded-[2px] px-3 py-2.5 text-left text-sm text-ivory/60 transition-colors hover:bg-ivory/[0.04] hover:text-ivory"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              className="h-[1.05rem] w-[1.05rem]"
            >
              <path
                d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 8l4 4-4 4M14 12H3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Sign out
          </button>
        </div>
      </aside>

      <div className="flex min-h-dvh w-full min-w-0 flex-col">
        {/* Mobile header */}
        <header className="sticky top-0 z-30 border-b border-forest/10 bg-forest px-4 py-3 text-ivory lg:hidden">
          <div className="flex items-center justify-between">
            <Link href="/admin/dashboard" aria-label="Huurbaken admin">
              <Logo className="h-7" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="text-xs text-ivory/70 transition-colors hover:text-ivory"
            >
              Sign out
            </button>
          </div>
          <nav className="mt-3 flex gap-5" aria-label="Admin">
            {links.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "border-b-2 pb-1.5 text-sm transition-colors",
                    active
                      ? "border-terracotta text-ivory"
                      : "border-transparent text-ivory/60",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}