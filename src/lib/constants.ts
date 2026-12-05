export const SITE = {
  name: "Tim Borovkov",
  tagline:
    "Software engineer by craft, classical liberal and European federalist 🇪🇺 by conviction. Shipping code since I was 12 - building products and companies that solve real problems ever since.",
  domains: ["timb.dev"],
} as const;

export const EMAIL = "me@timb.dev";

export const SOCIAL_LINKS = [
  { label: "Email", href: `mailto:${EMAIL}`, icon: "mail" },
  { label: "X", href: "https://x.com/timborovkov", icon: "x" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/timborovkov", icon: "linkedin" },
  { label: "Instagram", href: "https://www.instagram.com/theborovkov", icon: "instagram" },
  { label: "GitHub", href: "https://github.com/timborovkov", icon: "github" },
  { label: "Schedule a call", href: "https://cal.com/timbo", icon: "calendar" },
] as const;

export type ProjectStatus =
  "live" | "coming-soon" | "piloting" | "ongoing" | "former-role" | "archived";

export interface Project {
  name: string;
  displayName?: string;
  url: string;
  status: ProjectStatus;
  contribution: string;
  description: string;
  category: string;
  featured?: boolean;
  openSource?: boolean;
  githubUrl?: string;
}

export const CURRENT_PROJECTS: Project[] = [
  {
    name: "The Timeline",
    url: "https://thetimeline.cc",
    status: "piloting",
    category: "Team Memory",
    featured: true,
    openSource: true,
    githubUrl: "https://github.com/timborovkov/the-timeline-ai",
    contribution:
      "I’m building The Timeline to help teams keep track of decisions and commitments.",
    description:
      "It brings chats, meetings, and documents into a shared work record, with links back to the original sources.",
  },
  {
    name: "Tecci",
    url: "https://www.tecci.fi/",
    status: "ongoing",
    category: "Agency",
    contribution:
      "I lead engineering at Tecci, which I’ve been running with my partners since 2019.",
    description:
      "Our work spans enterprise web apps, commerce platforms, and integrations for clients including Puumerkki, Faba, and Cushman & Wakefield.",
  },
  {
    name: "Tim's Agent Skills",
    url: "https://github.com/timborovkov/tims-agent-skills",
    status: "ongoing",
    category: "Agent Skills",
    openSource: true,
    githubUrl: "https://github.com/timborovkov/tims-agent-skills",
    contribution:
      "I write reusable workflows for coding agents, from code review and testing to release documentation.",
    description:
      "The collection turns my development practices into instructions that work across Codex, Claude Code, Cursor, and other agents.",
  },
  {
    name: "AI Plan Index",
    url: "https://plans.timb.dev/",
    status: "live",
    category: "Side project",
    openSource: true,
    githubUrl: "https://github.com/timborovkov/ai-plan-index",
    contribution: "I built AI Plan Index to help pick a coding subscription.",
    description:
      "It brings plan prices, model benchmarks, and estimated usage into one comparison, so the monthly fee can be weighed against the work it covers.",
  },
];

export const EARLIER_PROJECTS: Project[] = [
  {
    name: "UpCharge",
    url: "https://upcharge.eu",
    status: "former-role",
    category: "Sharing Economy",
    contribution: "I co-founded UpCharge and served as its founding CEO.",
    description:
      "A power bank sharing network in Finland and Spain. I’ve since moved on to building in AI.",
  },
  {
    name: "IRMIN",
    displayName: "IRMIN",
    url: "https://irmin.co",
    status: "archived",
    category: "Data Infrastructure",
    openSource: true,
    githubUrl: "https://github.com/timborovkov/irmin",
    contribution: "I built IRMIN to give AI agents access to versioned data.",
    description:
      "It ingests data from different sources, tracks changes, and serves relevant context to agents. The project is archived; the code is open source.",
  },
  {
    name: "Vernix",
    url: "https://github.com/timborovkov/Vernix",
    status: "archived",
    category: "AI SaaS",
    openSource: true,
    githubUrl: "https://github.com/timborovkov/Vernix",
    contribution: "I built Vernix, an AI meeting assistant with integrations for 25+ tools.",
    description:
      "It joined calls on Zoom, Meet, Teams, and Webex to produce transcripts, summaries, and action items. No longer live; the code is on GitHub.",
  },
  {
    name: "RaccoonNest",
    displayName: "Raccoon Nest",
    url: "https://github.com/timborovkov/raccoon-nest",
    status: "archived",
    category: "Homelab",
    openSource: true,
    githubUrl: "https://github.com/timborovkov/raccoon-nest",
    contribution: "I built and documented a home cloud that can be recovered from a USB drive.",
    description:
      "Two machines host photo storage, file sync, Git, scheduling, and local AI tools. The configurations and recovery runbooks are open source.",
  },
];

export const MISSION = {
  heading: "More freedom over how we spend our lives.",
  body: "I want to automate as much work as possible so people can pursue what matters to them. That’s what draws me to AI, and what I want the products I build to contribute to.",
};

export const INTERESTS = [
  "Tech",
  "Startups",
  "LLMs",
  "AI agents",
  "Dev tools",
  "System architecture",
  "Workflow automation",
  "Data engineering",
  "Big data",
  "Open source",
  "Hackathons",
  "Homelabbing",
  "Politics",
  "Europe 🇪🇺",
  "Classical liberalism",
  "European federalism",
  "Economics",
  "Finance",
  "VC",
  "Personal freedom",
  "Parliamentary procedure",
  "Debates",
  "History",
  "Futurism",
  "City planning",
  "Public infrastructure",
  "Cycling",
  "Grand strategy games",
  "Craft beer",
  "Karaoke",
  "Techno",
] as const;

export const BIO_LEAD =
  "I'm Tim Borovkov, a founder and software engineer drawn to the hard problems at the intersection of tech, politics, and Europe's future. Born in Tallinn, raised in Helsinki. I've been shipping code since I was 12.";

export const BIO_SECTIONS: { heading: string; paragraphs: string[] }[] = [
  {
    heading: "Craft",
    paragraphs: [
      "I'm self-taught, and I've built most of what I know from the ground up. I work end-to-end, from the architecture to the product people use, and I lead engineering when the work calls for a team.",
    ],
  },
  {
    heading: "Companies",
    paragraphs: [
      "Tecci is the software consultancy I've been running with my partners since 2019. We build enterprise web apps, commerce, and integrations for Nordic companies.",
      "I co-founded UpCharge, a power bank sharing network in Finland and Spain, and served as its founding CEO. I've since moved on to building in AI.",
    ],
  },
  {
    heading: "Life",
    paragraphs: [
      "Side projects take the rest, mostly in AI and data. The past few years have been about getting sharper as an engineer, an architect, and a founder.",
      "I spend much of the year working remotely while traveling. Helsinki is home. Tallinn is where I go to focus.",
    ],
  },
  {
    heading: "Beliefs",
    paragraphs: [
      "When I'm not coding, you'll find me in political discussions. I'm a classical liberal and a European federalist 🇪🇺 - I advocate for free-market liberalism, open societies, and a more united, sovereign Europe. Tech is one of our most underused levers: the fastest way to build the scale and productivity Europe needs to stand on its own.",
    ],
  },
];
