import Link from "next/link";

export default function NotFound() {
  return (
    <main id="top" className="not-found">
      <p className="eyebrow">404 / route unavailable</p>
      <h1>Endpoint not found.</h1>
      <p>The requested page is unavailable.</p>
      <Link href="/" className="button button-primary">
        Return to the Control Plane →
      </Link>
    </main>
  );
}
