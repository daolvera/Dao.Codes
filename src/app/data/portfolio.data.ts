export interface SocialLink {
  name: string;
  url: string;
  handle: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/daolvera', handle: '@daolvera' },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/dan-olvera-21b50b223/',
    handle: 'Dan Olvera',
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@daocodes',
    handle: '@daocodes',
  },
];

export const PROFILE = {
  name: 'Dan Olvera',
  title: 'Software Engineer',
  company: 'IntelliTect',
  location: 'Spokane, WA',
  bio: `I work across .NET, Angular and Azure, mostly on AI and cloud projects. Outside of work I build side projects and help run the Spokane .NET User Group.`,
  email: 'dao.olvera@gmail.com',
  resumeUrl: 'assets/resume.pdf',
};

export const CERTIFICATIONS = [
  { code: 'AI-102', name: 'Azure AI Engineer' },
  { code: 'AZ-204', name: 'Azure Developer' },
  { code: 'DP-700', name: 'Fabric Data Engineer' },
];

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  links: ProjectLink[];
  featured?: boolean;
  note?: string;
}

export const PROJECTS: Project[] = [
  {
    title: 'BreakPoint AI',
    description:
      'Tennis coaching app that analyzes a video of your swing and gives feedback on each phase.',
    technologies: ['.NET Aspire', 'ONNX', 'TorchSharp', 'Angular'],
    links: [
      { label: 'Code', url: 'https://github.com/daolvera/Dao.AI.BreakPoint' },
    ],
    featured: true,
  },
  {
    title: 'Dao.Templates',
    description:
      '.NET Aspire templates for MCP servers, Angular frontends, auth and Azure deployment.',
    technologies: ['.NET Aspire', 'MCP', 'NuGet'],
    links: [
      { label: 'Code', url: 'https://github.com/daolvera/Dao.DotNet.Templates' },
      { label: 'NuGet', url: 'https://www.nuget.org/packages/Dao.Templates' },
    ],
    featured: true,
  },
  {
    title: 'LIHEAP Scheduling',
    description:
      'Appointment scheduling for energy-assistance agencies, run through my company Pacific Alpine.',
    technologies: ['.NET', 'Vue', 'Azure', 'Terraform'],
    links: [],
    note: 'Client work',
    featured: true,
  },
  {
    title: 'SemanticAssertions',
    description:
      'Test assertions for AI agents that check the important steps happened, not one exact path.',
    technologies: ['C#', 'Testing'],
    links: [{ label: 'Code', url: 'https://github.com/daolvera/SemanticAssertions' }],
  },
  {
    title: 'Dao.SWC',
    description: 'Star Wars CCG deck builder with real-time online play.',
    technologies: ['Angular', 'SignalR', '.NET Aspire'],
    links: [{ label: 'Code', url: 'https://github.com/daolvera/Dao.SWC' }],
  },
  {
    title: 'Angular Schematics',
    description: 'Scaffold Angular apps with MSAL auth or Bootstrap in one command.',
    technologies: ['Angular', 'MSAL'],
    links: [
      { label: 'MSAL', url: 'https://github.com/daolvera/Azure-Auth-Schematic' },
      { label: 'Bootstrap', url: 'https://github.com/daolvera/bootstrap-angular-schematic' },
    ],
  },
  {
    title: 'Dao.AI.Prompting',
    description: 'Write LLM prompts as typed C# objects.',
    technologies: ['C#', 'LLMs'],
    links: [{ label: 'Code', url: 'https://github.com/daolvera/Dao.AI.Prompting' }],
  },
  {
    title: 'DM Presenter',
    description: 'Electron app for game masters to share scenes to Discord.',
    technologies: ['Electron'],
    links: [{ label: 'Code', url: 'https://github.com/daolvera/DmPresenter' }],
  },
  {
    title: 'Meeting Timer',
    description: 'Shared speaking timers with room-wide messages.',
    technologies: ['Angular'],
    links: [{ label: 'Code', url: 'https://github.com/daolvera/MeetingTimer' }],
  },
];

export interface Role {
  company: string;
  title: string;
  period: string;
  blurb: string;
}

export const EXPERIENCE: Role[] = [
  {
    company: 'IntelliTect',
    title: 'Software Engineer',
    period: '2023 – now',
    blurb: 'AI, cloud and integration work for enterprise clients.',
  },
  {
    company: 'Pacific Alpine Software Solutions',
    title: 'Founder',
    period: '2026 – now',
    blurb: 'My own company, running software for community agencies.',
  },
  {
    company: 'Swire Coca-Cola',
    title: 'Developer Intern',
    period: '2022 – 2023',
    blurb: 'Internal .NET tools for finance and HR.',
  },
  {
    company: 'Brigham Young University',
    title: 'B.S. Computer Science',
    period: '2023',
    blurb: '',
  },
];

export interface Talk {
  title: string;
  date: string;
  venue: string;
  links: ProjectLink[];
}

export const USER_GROUP_URL = 'https://www.meetup.com/spokane-net-user-group/';

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const meetup = (id: string) =>
  `https://www.meetup.com/spokane-net-user-group/events/${id}/`;

export const PRESS: Talk = {
  title: 'Inland Journal: AI in medicine and the tech industry',
  date: 'Nov 2026',
  venue: 'Spokane Public Radio',
  links: [
    {
      label: 'Listen',
      url: 'https://www.spokanepublicradio.org/regional-news/2026-11-12/inland-journal-artificial-intelligence-in-medicine-and-the-tech-industry',
    },
  ],
};

export const TALKS: Talk[] = [
  {
    title: 'M365 Custom Sync Connectors',
    date: 'Sep 2026',
    venue: 'Spokane .NET User Group',
    links: [
      { label: 'Watch', url: yt('89rv3C-Qx4I') },
      { label: 'Event', url: meetup('316160806') },
    ],
  },
  {
    title: 'Full Stack Development with Aspire',
    date: 'Jun 2026',
    venue: 'Spokane .NET User Group',
    links: [
      { label: 'Event', url: meetup('314846908') },
      { label: 'Code', url: 'https://github.com/daolvera/Aspired' },
    ],
  },
  {
    title: 'Tech Rewind: 2025 Milestones & 2026 Look Ahead',
    date: 'Jan 2026',
    venue: '.NET + Python user groups',
    links: [
      { label: 'Watch', url: yt('raG4_QLA1a8') },
      { label: 'Event', url: meetup('312445924') },
    ],
  },
  {
    title: 'Machine Learning in .NET',
    date: 'Jan 2026',
    venue: '.NET Conf 2025 Spokane',
    links: [
      { label: 'Watch', url: yt('qmgeMFQftOM') },
      { label: 'Code', url: 'https://github.com/daolvera/Dao.AI.BreakPoint' },
    ],
  },
  {
    title: 'Utilizing AI Tools for .NET',
    date: 'Sep 2025',
    venue: 'Spokane .NET User Group',
    links: [
      { label: 'Watch', url: yt('6UJdtcuE4wA') },
      { label: 'Event', url: meetup('310469351') },
    ],
  },
  {
    title: "EF Core: It's All Foreign!",
    date: 'Feb 2025',
    venue: 'Spokane .NET User Group',
    links: [
      { label: 'Watch', url: yt('DgB5CIsPIOQ') },
      { label: 'Event', url: meetup('305365698') },
    ],
  },
  {
    title: 'Season of AI: Copilots',
    date: 'Dec 2024',
    venue: 'Spokane .NET User Group',
    links: [
      { label: 'Watch', url: yt('QKB3T3QJGjc') },
      { label: 'Event', url: meetup('303872910') },
    ],
  },
];
