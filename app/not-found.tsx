import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="container not-found">
      <p className="section-kicker">404</p>
      <h1>Page Not Found</h1>
      <p>
        The page may have moved. Start from the book page, learning hub or free sample.
      </p>
      <div className="hero-actions">
        <Link className="button button-primary" href="/learn">
          Visit the Learning Hub
        </Link>
        <Link className="button button-secondary" href="/">
          Return Home
        </Link>
      </div>
    </main>
  );
}
