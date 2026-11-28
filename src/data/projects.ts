export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  statement: string;
  focus: string[];
  technologies: string[];
  status?: string;
  year?: string;
  github?: string;
  demo?: string;
  image?: string;
  imageAlt?: string;
  accent: 'blue' | 'gold' | 'silver' | 'mint' | 'coral';
  index: string;
};

// Empty URLs, media, dates and technology stacks are intentional until verified.
export const projects: Project[] = [
  {
    slug: 'amdavadhacks', title: 'AmdavadHacks', index: '01', accent: 'gold',
    category: 'Entrepreneurship / Community / Events',
    summary: 'A student focused hackathon initiative based in Ahmedabad, bringing developers, innovators and aspiring entrepreneurs together.',
    statement: 'A place for ambitious student builders to meet, make and move ideas forward.',
    focus: ['Developer community', 'Hackathons', 'Entrepreneurship'], technologies: [], demo: 'https://hacksamdavad.vercel.app', image: '/projects/amdavadhacks.png', imageAlt: 'AmdavadHacks website preview with an orange and cream hackathon announcement',
  },
  {
    slug: 'ream-ai', title: 'REAM AI', index: '02', accent: 'blue',
    category: 'Artificial Intelligence / Automation',
    summary: 'An experimental AI powered desktop assistant designed to interact with applications, automate workflows and provide intelligent assistance.',
    statement: 'Exploring an assistant that can move from an answer to an action.',
    focus: ['Desktop assistance', 'Workflow automation', 'AI'], technologies: [], status: 'Experimental', image: '/projects/ream-ai.png', imageAlt: 'REAM AI desktop assistant interface preview with command and status panels',
  },
  {
    slug: 'convoy', title: 'Convoy', index: '03', accent: 'silver',
    category: 'Application Development / Geospatial Technology',
    summary: 'A family and group travel coordination application focused on location sharing, navigation and connected travel experiences.',
    statement: 'Helping people move together, even when the road divides them.',
    focus: ['Group travel', 'Location sharing', 'Navigation'], technologies: [], image: '/projects/convoy.png', imageAlt: 'Convoy travel coordination interface preview showing a map and group panel',
  },
  {
    slug: 'ai-powered-ats', title: 'AI-Powered ATS', index: '04', accent: 'mint',
    category: 'AI / Full-Stack Development',
    summary: 'An applicant tracking and shortlisting system designed to process multiple submissions and rank candidates or entries against requirements.',
    statement: 'Turning a high volume of submissions into a more structured review process.',
    focus: ['Applicant tracking', 'Shortlisting', 'AI'], technologies: [], image: '/projects/ai-powered-ats.png', imageAlt: 'AI-Powered ATS interface preview showing candidate review and analytics panels',
  },
  {
    slug: 'staffroom-ai', title: 'Staffroom AI', index: '05', accent: 'coral',
    category: 'AI / Education Technology',
    summary: 'An education focused AI initiative exploring intelligent tools and workflow improvements for teachers.',
    statement: 'Making more room for the human side of teaching.',
    focus: ['Teachers', 'Education', 'AI'], technologies: [], status: 'Exploration', demo: 'https://stafroom.onrender.com', image: '/projects/staffroom-ai.png', imageAlt: 'Staffroom education website preview with teacher-focused product introduction',
  },
];

export const futureProjects = ['CivicLens', 'SkilltradeX', 'Business management applications', 'Future AI products', 'Hackathon projects'];

export function getProject(slug: string) { return projects.find(project => project.slug === slug); }
