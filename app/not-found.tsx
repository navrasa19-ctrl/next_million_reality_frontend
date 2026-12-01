import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="card-panel max-w-lg w-full p-8 text-center border border-[var(--line)] space-y-5">
        <div className="eyebrow">404 · Page Not Found</div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--ink)]">
          We couldn&apos;t locate this page.
        </h1>
        <p className="text-xs text-[var(--muted)] leading-relaxed">
          The research page or dossier you requested may have moved or been updated. You can return home, browse our monitored developments, or explore the builder leaderboard.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/" className="btn gold">
            Return to Homepage
          </Link>
          <Link href="/listings" className="btn outline">
            Explore Listings
          </Link>
          <Link href="/#score" className="btn outline">
            The NextMillion Score
          </Link>
        </div>
      </div>
    </div>
  );
}

