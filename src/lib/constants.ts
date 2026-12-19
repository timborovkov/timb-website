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
  heading: "I’m Tim Borovkov, a founder and software engineer in Helsinki.",
  paragraphs: [
    "I taught myself to code at 12, sold my first app at 15, and have been building software and companies ever since. Today I’m co-founder and CTO of Tecci, a software consultancy, and I build my own products, mostly around AI.",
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
  "Founder and software engineer. I’ve been building software for clients and for my own companies since 2015. I work across application code, data, and infrastructure, mostly in TypeScript and Go, and I lead engineering teams.";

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
    title: "Co-founder, CTO",
    period: "2019 to now",
    location: "Helsinki",
    paragraphs: [
      "Tecci is the software consultancy I run with my partners. We build enterprise web apps, commerce platforms, and integrations with existing business systems for Nordic companies, including Puumerkki, Faba, and Cushman & Wakefield.",
      "I lead the technical work: architecture, hiring, delivery, and working with clients through their projects.",
    ],
  },
  {
    organisation: "UpCharge",
    url: "https://upcharge.eu",
    title: "Co-founder, CEO",
    period: "2021 to 2024",
    location: "Helsinki",
    paragraphs: [
      "A power bank sharing network. I built the first app and backend and took it from idea to market in about two months, then raised funding and ran the company as CEO.",
      "The network grew to around 800 stations, with partners in Finland, Spain, and the Netherlands. I stepped down at the end of 2024 to go deeper on building in AI.",
    ],
  },
  {
    organisation: "Don & Branco",
    title: "Software developer",
    period: "2018",
    location: "Helsinki",
    paragraphs: [],
  },
  {
    organisation: "Vertics",
    title: "Head of innovations",
    period: "2017 to 2018",
    location: "Helsinki",
    paragraphs: [
      "Software development and sales in the company’s early days, after my agency Nyxone merged into Vertics.",
    ],
  },
  {
    organisation: "Nyxone",
    title: "Founder",
    period: "2015 to 2017",
    location: "Espoo",
    paragraphs: [
      "A software agency I started as a teenager. Our first client was Aalto University, for an app that controlled smart learning spaces on campus.",
    ],
  },
];

export interface Education {
  school: string;
  detail?: string;
  period?: string;
}

export const EDUCATION: Education[] = [
  {
    school: "Haaga-Helia University of Applied Sciences",
    detail: "Bachelor of Business Administration, in progress",
    period: "2021 to now",
  },
  {
    school: "Suomen Yrittäjäopisto",
    detail: "Vocational qualification in business information technology",
    period: "2020",
  },
];

export interface Award {
  title: string;
  event: string;
  year: string;
  description: string;
  url?: string;
}

export const AWARDS: Award[] = [
  {
    title: "Most innovative app, Huawei Challenge",
    event: "Junction",
    year: "2021",
    description:
      "A location-based buy-and-sell app that recognised an item from its photo and suggested the title, description, and tags.",
  },
  {
    title: "Winner",
    event: "Hack the Office",
    year: "2016",
    description:
      "3ODEL, a 3D tool that shows building maintenance companies property data from IoT sensors. Announced at Slush.",
    url: "https://www.caverion.com/newsroom/releases/2016/3odels-innovative-3d-visualisation-tool-for-propertydata-wins-hack-the-office/",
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
