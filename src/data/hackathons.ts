export type Hackathon = {
  slug: string;
  title: string;
  result: string;
  date?: string;
  location?: string;
  organizer?: string;
  summary: string;
  detail: string;
  theme: string;
};

// Facts come from the user-supplied PORTFOLIO_DESIGN_PACK.pdf. Private certificate details are omitted.
export const hackathons: Hackathon[] = [
  { slug: 'supervity-autopilot', title: 'Supervity AutoPilot Hackathon', result: 'Third Place', location: 'Ahmedabad, India', summary: 'A third-place finish in an enterprise AI challenge.', detail: 'A fast-paced opportunity to turn an AI idea into a working presentation with a team. The supplied report confirms the placement; project specifics are left open until Kavyaan provides them.', theme: 'ARTIFICIAL INTELLIGENCE / TEAM BUILDING' },
  { slug: 'hackthestack-2026', title: 'HackTheStack 2026', result: 'Third Place', date: '8 August 2026', organizer: 'StackCode Training Institute', summary: 'A third-place finish at HackTheStack 2026.', detail: 'Building under a deadline, presenting the outcome and learning from other teams. The associated project is not named in the supplied material, so this record focuses on the verified result.', theme: 'HACKATHON / ENGINEERING' },
  { slug: 'ctrl-freak-2026', title: 'CTRL FREAK 2026', result: 'Offline Finalist', date: '4 October 2026', location: 'Ahmedabad, India', organizer: 'HackBriven', summary: 'Reached the offline final of CTRL FREAK 2026.', detail: 'A competition milestone that reflects the process of taking an idea through selection and into an in-person build event. Project and team details can be added when supplied.', theme: 'COMPETITION / FINALIST' },
  { slug: 'metro-hacks-midnight', title: 'Metro Hacks Midnight Edition', result: 'Participant', date: '10 October 2026', summary: 'A short build challenge centered on public transport.', detail: 'The supplied report describes a 120-minute challenge around Gujarat Metro and public transport. No specific project outcome is claimed here.', theme: 'PUBLIC TRANSPORT / RAPID PROTOTYPING' },
];

export function getHackathon(slug: string) { return hackathons.find(item => item.slug === slug); }
