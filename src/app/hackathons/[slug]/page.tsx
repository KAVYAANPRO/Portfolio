import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, MoveLeft } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { getHackathon, hackathons } from '@/data/hackathons';

export function generateStaticParams() {
  return hackathons.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const item = getHackathon((await params).slug);
  return item ? { title: item.title, description: item.summary } : {};
}

export default async function HackathonPage({ params }: { params: Promise<{ slug: string }> }) {
  const item = getHackathon((await params).slug);
  if (!item) notFound();
  const index = hackathons.findIndex((entry) => entry.slug === item.slug);
  const prev = hackathons[(index - 1 + hackathons.length) % hackathons.length];
  const next = hackathons[(index + 1) % hackathons.length];

  return (
    <main className="case-page hackathon-page">
      <header className="case-nav">
        <Link href="/#achievements" className="case-back">
          <MoveLeft size={17} /> Milestones
        </Link>
        <Link href="/" className="brand" aria-label="Kavyaan Peswani home">
          <BrandMark variant="dark" size={32} />
        </Link>
        <span className="mono case-counter">
          FIELD NOTE / {String(index + 1).padStart(2, '0')}
        </span>
      </header>

      <section className="hackathon-hero">
        <div className="hackathon-overline">
          <span>
            FIELD NOTE {String(index + 1).padStart(2, '0')} / {String(hackathons.length).padStart(2, '0')}
          </span>
          <span>{item.theme}</span>
        </div>
        <div className="hackathon-heading">
          <p className="eyebrow">BUILT UNDER PRESSURE</p>
          <h1>{item.title}</h1>
          <div className="hackathon-result">
            <span>OUTCOME</span>
            <strong>{item.result}</strong>
          </div>
        </div>
      </section>

      <section className="hackathon-body">
        <div>
          <p className="eyebrow">EVENT RECORD</p>
          <h2>
            Ideas move faster
            <br />
            with a <em>deadline.</em>
          </h2>
          <dl className="hackathon-dl">
            <div>
              <dt>Event</dt>
              <dd>{item.title}</dd>
            </div>
            <div>
              <dt>Outcome</dt>
              <dd>{item.result}</dd>
            </div>
            {item.date && (
              <div>
                <dt>Date</dt>
                <dd>{item.date}</dd>
              </div>
            )}
            {item.location && (
              <div>
                <dt>Location</dt>
                <dd>{item.location}</dd>
              </div>
            )}
            {item.organizer && (
              <div>
                <dt>Organizer</dt>
                <dd>{item.organizer}</dd>
              </div>
            )}
          </dl>
        </div>

        <div>
          <p className="hackathon-summary">{item.summary}</p>
          <p>{item.overview}</p>

          <div className="case-focus">
            <span className="eyebrow">FOCUS AREAS</span>
            {item.focusAreas.map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>

          <div className="hackathon-sections">
            <div className="hackathon-note-block">
              <span className="eyebrow">PROBLEM CONTEXT</span>
              <p>{item.challenge}</p>
            </div>
            <div className="hackathon-note-block">
              <span className="eyebrow">EXPERIENCE &amp; CONTRIBUTION</span>
              <p>{item.experience}</p>
            </div>
            <div className="hackathon-note-block">
              <span className="eyebrow">KEY LEARNING</span>
              <p>{item.learning}</p>
            </div>
          </div>
        </div>
      </section>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '20px var(--gutter)',
          borderTop: '1px solid var(--line)',
          background: 'var(--paper)',
        }}
      >
        <Link href={`/hackathons/${prev.slug}`} className="case-back">
          <MoveLeft size={16} /> Previous: {prev.title}
        </Link>
        <Link href="/#achievements" className="case-back">
          All milestones
        </Link>
      </div>

      <Link href={`/hackathons/${next.slug}`} className="next-project">
        <span className="eyebrow">NEXT FIELD NOTE</span>
        <strong>{next.title}</strong>
        <ArrowUpRight aria-hidden="true" />
      </Link>

      <footer className="case-footer">
        <span>© {new Date().getFullYear()} Kavyaan Peswani</span>
        <Link href="/#achievements">Return to milestones</Link>
      </footer>
    </main>
  );
}
