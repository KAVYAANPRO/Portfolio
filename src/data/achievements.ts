export type Achievement = {
  title: string;
  result: string;
  description: string;
  date?: string;
  location?: string;
  slug?: string;
};

export const achievements: Achievement[] = [
  {
    title: 'Supervity AutoPilot Hackathon',
    result: 'Third Place',
    description: 'An enterprise AI hackathon in Ahmedabad.',
    location: 'Ahmedabad, India',
    slug: 'supervity-autopilot',
  },
  {
    title: 'HackTheStack 2026',
    result: 'Third Place',
    description: 'A competitive build event organized by StackCode Training Institute.',
    date: '8 Aug 2026',
    slug: 'hackthestack-2026',
  },
  {
    title: 'Metro Hacks — Midnight Edition',
    result: 'Participant',
    description: 'A 120-minute challenge focused on Gujarat Metro and public transport.',
    date: '10 Oct 2026',
    location: 'Ahmedabad, India',
    slug: 'metro-hacks-midnight',
  },
  {
    title: 'CTRL FREAK 2026',
    result: 'Offline Finalist',
    description: 'Advanced to the offline final in Ahmedabad, organized by HackBriven.',
    date: '4 Oct 2026',
    location: 'Ahmedabad, India',
    slug: 'ctrl-freak-2026',
  },
];

export const organizingInitiative = {
  title: 'AmdavadHacks',
  role: 'Organizing Initiative',
  location: 'Ahmedabad, India',
  description:
    'A student-focused hackathon organizing initiative bringing developers, innovators, and aspiring entrepreneurs together in Ahmedabad.',
  projectSlug: 'amdavadhacks',
};
