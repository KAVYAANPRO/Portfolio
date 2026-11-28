import Image from 'next/image';
import type { Project } from '@/data/projects';

export function ProjectVisual({ project, large = false }: { project: Project; large?: boolean }) {
  if (!project.image) return null;
  return (
    <div className={`project-visual project-image ${large ? 'visual-large' : ''}`}>
      <Image
        src={project.image}
        alt={project.imageAlt ?? `${project.title} project visual`}
        fill
        priority
        loading="eager"
        sizes={large ? '(max-width: 700px) 100vw, 90vw' : '(max-width: 700px) 100vw, 45vw'}
        className="project-image-media"
      />
      <span className="visual-caption">
        {project.title} / {project.index}
      </span>
    </div>
  );
}
