import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-6xl font-semibold text-gradient">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold">This page doesn&apos;t exist</h1>
      <p className="mt-3 max-w-sm text-sm text-fg-muted">
        The link may be outdated, or the page has moved.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-accent-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-500"
      >
        Back home
      </Link>
    </main>
  );
}
