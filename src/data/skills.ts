export type SkillGroup = { category: string; items: string[]; note: string };

export const skillGroups: SkillGroup[] = [
  { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'], note: 'Interfaces and interaction' },
  { category: 'Backend', items: ['Python', 'Flask', 'Node.js', 'Express'], note: 'Services and systems' },
  { category: 'Databases', items: ['MySQL', 'MongoDB', 'Supabase', 'Firebase'], note: 'Data foundations' },
  { category: 'Artificial Intelligence', items: ['LLM integrations', 'AI-powered automation', 'Local model experimentation', 'AI application development'], note: 'Intelligent products' },
  { category: 'Developer Tools', items: ['Git', 'GitHub', 'Vercel', 'Flutter'], note: 'The building workflow' },
];

// Docker is omitted until experience with it is confirmed.
