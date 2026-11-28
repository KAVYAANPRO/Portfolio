export type Achievement = {
  title: string;
  result?: string;
  description?: string;
  date?: string;
  certificate?: string;
  image?: string;
  team?: string;
  slug?: string;
};

export const achievements: Achievement[] = [
  { title: 'Supervity AutoPilot Hackathon', result: 'Third Place', description: 'An enterprise AI hackathon in Ahmedabad.', slug: 'supervity-autopilot' },
  { title: 'HackTheStack 2026', result: 'Third Place', description: 'A competitive build event organized by StackCode Training Institute.', date: '2026-08-08', slug: 'hackthestack-2026' },
  { title: 'CTRL FREAK 2026', result: 'Offline Finalist', description: 'Advanced to the offline final in Ahmedabad.', date: '2026-10-04', slug: 'ctrl-freak-2026' },
  { title: 'Metro Hacks Midnight Edition', result: 'Participant', description: 'A time-boxed challenge focused on public transport.', date: '2026-10-10', slug: 'metro-hacks-midnight' },
  { title: 'AmdavadHacks', description: 'Student hackathon organizing initiative' },
];
