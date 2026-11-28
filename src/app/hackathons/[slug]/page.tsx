import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, MoveLeft } from 'lucide-react';
import { getHackathon, hackathons } from '@/data/hackathons';

export function generateStaticParams() { return hackathons.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const item = getHackathon((await params).slug);
  return item ? { title: item.title, description: item.summary } : {};
}

export default async function HackathonPage({ params }: { params: Promise<{ slug: string }> }) {
  const item = getHackathon((await params).slug);
  if (!item) notFound();
  const index = hackathons.findIndex(entry => entry.slug === item.slug);
  const next = hackathons[(index + 1) % hackathons.length];
  return <main className="case-page hackathon-page">
    <header className="case-nav"><Link href="/#achievements" className="case-back"><MoveLeft size={17}/> Milestones</Link><Link href="/" className="brand" aria-label="Kavyaan Peswani home"><Image src="/brand/kp-mark.svg" alt="" width={42} height={42}/></Link><span className="mono case-counter">FIELD NOTE / {String(index + 1).padStart(2, '0')}</span></header>
    <section className="hackathon-hero"><div className="hackathon-overline"><span>FIELD NOTE {String(index + 1).padStart(2, '0')} / {String(hackathons.length).padStart(2, '0')}</span><span>{item.theme}</span></div><div className="hackathon-heading"><p className="eyebrow">BUILDING UNDER PRESSURE</p><h1>{item.title}</h1><div className="hackathon-result"><span>RESULT</span><strong>{item.result}</strong></div></div><div className="hackathon-wheel" aria-hidden="true"><span>{String(index + 1).padStart(2, '0')}</span></div></section>
    <section className="hackathon-body"><div><p className="eyebrow">THE MOMENT</p><h2>Ideas move faster<br/>with a deadline.</h2></div><div><p className="hackathon-summary">{item.summary}</p><p>{item.detail}</p><dl><div><dt>Event</dt><dd>{item.title}</dd></div>{item.date && <div><dt>Date</dt><dd>{item.date}</dd></div>}{item.location && <div><dt>Location</dt><dd>{item.location}</dd></div>}{item.organizer && <div><dt>Organizer</dt><dd>{item.organizer}</dd></div>}</dl></div></section>
    <Link href={`/hackathons/${next.slug}`} className="next-project"><span className="eyebrow">NEXT FIELD NOTE</span><strong>{next.title}</strong><ArrowUpRight aria-hidden="true"/></Link>
    <footer className="case-footer"><span>© {new Date().getFullYear()} Kavyaan Peswani</span><Link href="/#achievements">Return to milestones</Link></footer>
  </main>;
}
