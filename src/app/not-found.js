import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-forest px-6 py-20 text-center text-ivory">
      <p className="eyebrow text-gold">404</p>
      <h1 className="mt-5 text-4xl text-ivory sm:text-5xl">
        Seite nicht gefunden
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/70">
        Die angeforderte Seite existiert nicht oder wurde verschoben.
        <br />
        The page you are looking for does not exist.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/de"
          className="inline-flex h-11 items-center rounded-[2px] bg-gold px-5 text-sm font-medium text-forest-deep transition-colors hover:bg-gold-deep hover:text-ivory"
        >
          Deutsch
        </Link>
        <Link
          href="/en"
          className="inline-flex h-11 items-center rounded-[2px] border border-ivory/40 px-5 text-sm font-medium text-ivory transition-colors hover:bg-ivory hover:text-forest"
        >
          English
        </Link>
      </div>
    </main>
  );
}