import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-forest px-6 py-20 text-center text-ivory">
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative">
        <p className="eyebrow justify-center text-terracotta-deep">404</p>
        <h1 className="display-2 mt-5 text-ivory">Seite nicht gefunden</h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/70">
          Die angeforderte Seite existiert nicht oder wurde verschoben.
          <br />
          The page you are looking for does not exist.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/de"
            className="inline-flex h-11 items-center rounded-[2px] bg-terracotta px-5 text-sm font-medium text-white transition-colors hover:bg-terracotta-deep"
          >
            Deutsch
          </Link>
          <Link
            href="/en"
            className="inline-flex h-11 items-center rounded-[2px] border border-ivory/35 px-5 text-sm font-medium text-ivory transition-colors hover:bg-ivory hover:text-forest"
          >
            English
          </Link>
        </div>
      </div>
    </main>
  );
}