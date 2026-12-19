export const SITE = {
  name: "Tim Borovkov",
  tagline:
    "Classical liberal and European federalist 🇪🇺. I started coding at 12 and have been building software ever since.",
  domains: ["timb.dev"],
} as const;

export const EMAIL = "me@timb.dev";
export const CAL_URL = "https://cal.com/timbo";

export const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/timborovkov" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/timborovkov" },
  { label: "X", href: "https://x.com/timborovkov" },
  { label: "Instagram", href: "https://www.instagram.com/theborovkov" },
] as const;

/* ---------------------------------------------------------------- Home */

export const INTRO = {
  heading: "I’m Tim Borovkov, a self‑taught engineer and founder in Helsinki.",
  paragraphs: [
    "I lead engineering at Tecci, the software consultancy I’ve run with my partners since 2019, and I build my own products, mostly around AI. I started coding at 12 and have learned most of what I know by building things.",
    "I want to automate as much work as possible so people have more freedom over how they spend their lives. That’s what draws me to AI, and what I want the products I build to contribute to.",
    "When I’m not coding, you’ll find me in political discussions. I’m a classical liberal and a European federalist 🇪🇺, and I think tech is one of Europe’s most underused levers.",
  ],
} as const;

/* ------------------------------------------------------------ Projects */

/** Things I built. Jobs and companies live in the CV below. */
export interface Project {
  name: string;
  /** Where the name links: the product if it is live, otherwise the source. */
  url: string;
  githubUrl?: string;
  /** One or two plain words on where the project stands. */
  state: "Piloting" | "Live" | "Open source" | "Archived";
  description: string;
  /** Shown on the homepage. */
  featured?: boolean;
}

export const CURRENT_PROJECTS: Project[] = [
  {
    name: "The Timeline",
    url: "https://thetimeline.cc",
    githubUrl: "https://github.com/timborovkov/the-timeline-ai",
    state: "Piloting",
    featured: true,
    description:
      "A shared work record that helps teams keep track of decisions and commitments. It brings chats, meetings, and documents together, with links back to the original sources.",
  },
  {
    name: "Tim’s Agent Skills",
    url: "https://github.com/timborovkov/tims-agent-skills",
    githubUrl: "https://github.com/timborovkov/tims-agent-skills",
    state: "Open source",
    featured: true,
    description:
      "Reusable workflows for coding agents, from code review and testing to release documentation. They turn my development practices into instructions that work across Codex, Claude Code, Cursor, and other agents.",
  },
  {
    name: "AI Plan Index",
    url: "https://plans.timb.dev/",
    githubUrl: "https://github.com/timborovkov/ai-plan-index",
    state: "Live",
    featured: true,
    description:
      "I built it to help me choose a coding subscription. It compares plan prices, model benchmarks, and estimated usage so you can see what each subscription costs and how much it includes.",
  },
  {
    name: "Orbit",
    url: "https://github.com/timborovkov/orbit",
    githubUrl: "https://github.com/timborovkov/orbit",
    state: "Open source",
    description:
      "Agents that work in the social orbit of a business, discovering people and opportunities.",
  },
];

export const EARLIER_PROJECTS: Project[] = [
  {
    name: "IRMIN",
    url: "https://github.com/timborovkov/irmin",
    githubUrl: "https://github.com/timborovkov/irmin",
    state: "Archived",
    description:
      "A data platform that gave AI agents access to versioned data. It ingested data from different sources, tracked changes, and served relevant context to agents.",
  },
  {
    name: "Vernix",
    url: "https://github.com/timborovkov/Vernix",
    githubUrl: "https://github.com/timborovkov/Vernix",
    state: "Archived",
    description:
      "An AI meeting assistant with integrations for 25+ tools. It joined calls on Zoom, Meet, Teams, and Webex to produce transcripts, summaries, and action items.",
  },
  {
    name: "Raccoon Nest",
    url: "https://github.com/timborovkov/raccoon-nest",
    githubUrl: "https://github.com/timborovkov/raccoon-nest",
    state: "Archived",
    description:
      "A home cloud that can be recovered from a USB drive. Two machines host photo storage, file sync, Git, scheduling, and local AI tools, with the configurations and recovery runbooks published.",
  },
];

/* ------------------------------------------------------------------ CV */

export const CV_SUMMARY =
  "Software engineer and founder. I work across application code, data, and infrastructure, mostly in TypeScript and Go, and I lead engineering when the work calls for a team.";

export interface Role {
  organisation: string;
  url?: string;
  title: string;
  /** Leave out rather than guess. */
  period?: string;
  location?: string;
  paragraphs: string[];
}

export const EXPERIENCE: Role[] = [
  {
    organisation: "Tecci",
    url: "https://www.tecci.fi/",
    title: "Partner, engineering lead",
    period: "2019 to now",
    location: "Helsinki",
    paragraphs: [
      "Tecci is the software consultancy I run with my partners. We build enterprise web apps, commerce platforms, and integrations with existing business systems for Nordic companies, including Puumerkki, Faba, and Cushman & Wakefield.",
      "I lead engineering: architecture, delivery, and the team.",
    ],
  },
  {
    organisation: "UpCharge",
    url: "https://upcharge.eu",
    title: "Co-founder, founding CEO",
    location: "Finland and Spain",
    paragraphs: [
      "A power bank sharing network. I co-founded the company and ran it as its first CEO, then stepped back from the day-to-day to go deeper on building in AI.",
    ],
  },
];

export interface Education {
  school: string;
  url?: string;
  detail?: string;
  period?: string;
}

export const EDUCATION: Education[] = [
  {
    school: "Haaga-Helia University of Applied Sciences",
    url: "https://www.haaga-helia.fi/en",
  },
];

export const SKILLS: { area: string; items: string }[] = [
  { area: "Languages", items: "TypeScript, Go" },
  {
    area: "Product engineering",
    items: "Enterprise web apps, commerce platforms, integrations with existing business systems",
  },
  { area: "AI and data", items: "LLM applications, AI agents, data pipelines" },
  { area: "Infrastructure", items: "Self-hosted infrastructure" },
  { area: "Leadership", items: "Software architecture, engineering leadership" },
];

export const INTERESTS = [
  "Startups",
  "AI agents",
  "Open source",
  "Hackathons",
  "Homelabbing",
  "European politics",
  "Economics and finance",
  "Parliamentary procedure",
  "History",
  "City planning",
  "Cycling",
  "Grand strategy games",
  "Craft beer",
  "Karaoke",
  "Techno",
] as const;
