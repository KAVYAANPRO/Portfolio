export type Hackathon = {
  slug: string;
  title: string;
  result: string;
  date?: string;
  location?: string;
  organizer?: string;
  summary: string;
  overview: string;
  challenge: string;
  experience: string;
  learning: string;
  focusAreas: string[];
  theme: string;
};

// Verified facts from user-supplied records. Private certificate details and unverified claims are omitted.
export const hackathons: Hackathon[] = [
  {
    slug: 'supervity-autopilot',
    title: 'Supervity AutoPilot Hackathon',
    result: 'Third Place',
    location: 'Ahmedabad, India',
    summary: 'A third-place finish in an enterprise AI automation challenge.',
    overview:
      'A fast-paced opportunity to take an enterprise AI concept from an initial idea to a working presentation under time constraints.',
    challenge:
      'Designing practical AI-driven workflow assistance that feels reliable and understandable in a real operational context.',
    experience:
      'Collaborated in a team environment to shape the concept, iterate rapidly on the prototype, and present the final solution to judges.',
    learning:
      'Sharpened how to scope an ambitious AI idea down to a demonstrable core within a single hackathon sprint.',
    focusAreas: ['Enterprise AI', 'Workflow Automation', 'Rapid Prototyping'],
    theme: 'ARTIFICIAL INTELLIGENCE / TEAM BUILDING',
  },
  {
    slug: 'hackthestack-2026',
    title: 'HackTheStack 2026',
    result: 'Third Place',
    date: '8 August 2026',
    organizer: 'StackCode Training Institute',
    summary: 'A third-place finish at HackTheStack 2026.',
    overview:
      'A competitive engineering build event organized by StackCode Training Institute, focused on shipping a functional solution under a strict deadline.',
    challenge:
      'Turning an open-ended prompt into a coherent, working build ready for live demonstration within the event window.',
    experience:
      'Built under a tight deadline, refined the presentation narrative, and engaged with other student builders and teams.',
    learning:
      'Reinforced the value of clean execution, clear problem framing, and calm iteration when the clock is running.',
    focusAreas: ['Full-Stack Build', 'Deadline Execution', 'Live Demo'],
    theme: 'HACKATHON / ENGINEERING',
  },
  {
    slug: 'metro-hacks-midnight',
    title: 'Metro Hacks — Midnight Edition',
    result: 'Participant',
    date: '10 October 2026',
    location: 'Ahmedabad, India',
    summary: 'A 120-minute rapid build challenge centered on public transport.',
    overview:
      'An intensive midnight sprint centered on Gujarat Metro and urban public transport challenges.',
    challenge:
      'Exploring meaningful commuter and transit improvements within a compressed 120-minute time-box.',
    experience:
      'Focused on rapid problem framing and prototyping under extreme time pressure alongside fellow local builders.',
    learning:
      'Demonstrated how much clarity a strict 120-minute constraint forces on product decisions and prioritization.',
    focusAreas: ['Public Transport', 'Rapid Prototyping', '120-Min Sprint'],
    theme: 'PUBLIC TRANSPORT / RAPID PROTOTYPING',
  },
  {
    slug: 'ctrl-freak-2026',
    title: 'CTRL FREAK 2026',
    result: 'Offline Finalist',
    date: '4 October 2026',
    location: 'Ahmedabad, India',
    organizer: 'HackBriven',
    summary: 'Advanced through selection to the offline final of CTRL FREAK 2026.',
    overview:
      'A multi-stage competition organized by HackBriven, progressing from initial selection into an in-person offline final in Ahmedabad.',
    challenge:
      'Moving from a qualifying proposal into an in-person build and evaluation environment.',
    experience:
      'Represented an idea through selection and participated in the offline finalist round in Ahmedabad.',
    learning:
      'Experienced the transition from remote submission to live, in-person engineering and presentation.',
    focusAreas: ['Offline Final', 'Product Pitch', 'In-Person Build'],
    theme: 'COMPETITION / FINALIST',
  },
];

export function getHackathon(slug: string) {
  return hackathons.find((item) => item.slug === slug);
}
