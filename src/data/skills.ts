export type SkillGroup = {
  id: string;
  category: string;
  shortLabel: string;
  items: string[];
  note: string;
  summary: string;
  relatedProjects: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    category: 'Frontend engineering',
    shortLabel: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
    note: 'Interfaces and interaction',
    summary: 'Editorial interfaces, responsive systems, and interactive web applications built with clarity and performance.',
    relatedProjects: ['amdavadhacks', 'staffroom-ai', 'convoy'],
  },
  {
    id: 'backend',
    category: 'Backend engineering',
    shortLabel: 'Backend',
    items: ['Python', 'Flask', 'Node.js', 'Express'],
    note: 'Services and systems',
    summary: 'Application logic, APIs, and automation pipelines connecting interfaces to data and models.',
    relatedProjects: ['ream-ai', 'ai-powered-ats'],
  },
  {
    id: 'ai',
    category: 'Artificial intelligence',
    shortLabel: 'AI Systems',
    items: ['LLM integrations', 'AI-powered automation', 'Local model experimentation', 'AI application development'],
    note: 'Intelligent products',
    summary: 'Practical AI workflows, structured evaluation, and assistant architectures that move from answers to actions.',
    relatedProjects: ['ream-ai', 'ai-powered-ats', 'staffroom-ai'],
  },
  {
    id: 'databases',
    category: 'Databases and infrastructure',
    shortLabel: 'Data & Infra',
    items: ['MySQL', 'MongoDB', 'Supabase', 'Firebase', 'Vercel'],
    note: 'Data foundations',
    summary: 'Relational and document persistence paired with fast, reliable deployment workflows.',
    relatedProjects: ['convoy', 'ai-powered-ats'],
  },
  {
    id: 'tools',
    category: 'Developer tools',
    shortLabel: 'Dev Tools',
    items: ['Git', 'GitHub', 'Flutter'],
    note: 'The building workflow',
    summary: 'Versioned collaboration, cross-platform exploration, and disciplined iteration from prototype to release.',
    relatedProjects: ['convoy', 'amdavadhacks'],
  },
  {
    id: 'product',
    category: 'Product development',
    shortLabel: 'Product',
    items: ['System architecture', 'Rapid prototyping', 'Hackathon execution', 'Community building'],
    note: 'From idea to reality',
    summary: 'Scoping ambiguous problems under constraints, shipping working prototypes, and organizing spaces for builders.',
    relatedProjects: ['amdavadhacks', 'staffroom-ai', 'ream-ai'],
  },
];
