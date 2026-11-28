export type Achievement = {
  title: string;
  result?: string;
  description?: string;
  date?: string;
  certificate?: string;
  image?: string;
  team?: string;
};

export const achievements: Achievement[] = [
  { title: 'Supervity AutoPilot Hackathon', result: 'Third Place' },
  { title: 'Stackcode Hackathon', result: 'Third Place' },
  { title: 'AmdavadHacks', description: 'Student hackathon organizing initiative' },
];
