import Link from 'next/link';

export default function NotFound() {
  return <main className="error-page"><div className="error-orbit" aria-hidden="true"><span>404</span></div><p className="eyebrow">SIGNAL LOST / 404</p><h1>This path leads somewhere else.</h1><p>The page you were looking for is no longer here.</p><Link className="button button-light" href="/">Return to the beginning</Link></main>;
}
