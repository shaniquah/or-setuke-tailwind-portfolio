import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell section">
      <p className="eyebrow">404 / Page not found</p>
      <h1>This page has moved beyond reach.</h1>
      <p className="lead">The address may have changed. Explore my current work or view my résumé.</p>
      <div className="actions">
        <Link className="primary" href="/">Back to portfolio</Link>
        <Link className="secondary" href="/resume">View résumé</Link>
      </div>
    </main>
  );
}
