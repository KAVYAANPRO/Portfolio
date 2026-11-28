import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, MoveLeft } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { getProject, projects } from '@/data/projects';
import { ProjectVisual } from '@/components/ProjectVisual';

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: `${project.title} — Kavyaan Peswani`, description: project.summary },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const structured = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.summary,
    creator: { '@type': 'Person', name: 'Kavyaan Peswani' },
  };
  return (
    <main className={`case-page accent-${project.accent}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, '\\u003c') }}
      />
      <header className="case-nav">
        <Link href="/#work" className="case-back">
          <MoveLeft size={17} /> All work
        </Link>
        <Link href="/" className="brand" aria-label="Kavyaan Peswani home">
          <BrandMark variant="dark" size={32} />
        </Link>
        <span className="mono case-counter">CASE / {project.index}</span>
      </header>
      <section className="case-hero">
        <div className="case-heading">
          <p className="eyebrow">SELECTED WORK / {project.index}</p>
          <h1>{project.title}</h1>
          <p className="case-lede">{project.statement}</p>
          <div className="case-meta">
            <span>{project.category}</span>
            {project.status && <span>{project.status}</span>}
          </div>
        </div>
        <ProjectVisual project={project} large />
      </section>
      <section className="case-body">
        <div>
          <p className="eyebrow">THE IDEA</p>
          <h2>At the intersection of curiosity and use.</h2>
        </div>
        <div>
          <p>{project.summary}</p>
          <div className="case-focus">
            <span className="eyebrow">FOCUS AREAS</span>
            {project.focus.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          {project.technologies.length > 0 && (
            <div className="case-focus">
              <span className="eyebrow">TECHNOLOGIES</span>
              {project.technologies.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          )}
          <div className="case-links">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="button button-solid">
                Visit live site <ArrowUpRight size={16} />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="button">
                GitHub <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </section>
      <Link href={`/work/${next.slug}`} className="next-project">
        <span className="eyebrow">NEXT PROJECT</span>
        <strong>{next.title}</strong>
        <ArrowUpRight aria-hidden="true" />
      </Link>
      <footer className="case-footer">
        <span>© {new Date().getFullYear()} Kavyaan Peswani</span>
        <Link href="/#work">Return to work</Link>
      </footer>
    </main>
  );
}
