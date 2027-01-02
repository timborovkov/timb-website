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
  { label: "Hugging Face", href: "https://huggingface.co/timborovkov" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/timborovkov" },
  { label: "X", href: "https://x.com/timborovkov" },
  { label: "Instagram", href: "https://www.instagram.com/theborovkov" },
] as const;

/* ---------------------------------------------------------------- Home */

export const INTRO = {
  heading: "I’m Tim Borovkov, a founder and software engineer based in Helsinki.",
  paragraphs: [
    "I taught myself to code at 12, sold my first app at 15, and have been building software and companies ever since. Today I’m co-founder and lead developer of Tecci, a software consultancy, and I build my own products, mostly around AI.",
    "I want to automate as much work as possible so people have more freedom over how they spend their lives. That’s what draws me to AI, and what I want the products I build to contribute to.",
    "Politically, I’m a classical liberal and a European federalist 🇪🇺, and I think tech is one of Europe’s most underused levers.",
  ],
} as const;

/* ------------------------------------------------------------ Projects */

/** Things I built. Jobs and companies live under Background below. */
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
    name: "Nanocrew",
    url: "https://nano.timb.dev",
    githubUrl: "https://github.com/timborovkov/nanocrew",
    state: "Open source",
    featured: true,
    description:
      "AI teammates that do real work for you, on a computer or server of your own. Each one has a job, a memory, and its own computer, and thinks with the AI model you choose.",
  },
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
    url: "https://orbit.timb.dev",
    githubUrl: "https://github.com/timborovkov/orbit",
    state: "Open source",
    featured: true,
    description:
      "Agents that work in the social orbit of a business, discovering people and opportunities.",
  },
];

/** Not a project, so it gets a passing link on the projects page rather than an entry. */
export const AGENT_SKILLS_URL = "https://github.com/timborovkov/tims-agent-skills";

/** Models I trained, and the datasets and evaluations around them. Not products that use AI. */
export const ML_PROJECTS: Project[] = [
  {
    name: "Decision Extractor",
    url: "https://huggingface.co/timborovkov/qwen3.5-4b-decision-extractor",
    githubUrl: "https://github.com/timborovkov/decision-action-extractor",
    state: "Open source",
    description:
      "A small language model, fine-tuned from Qwen3.5-4B, that pulls decisions, action items, and open questions out of chats, emails, and meeting transcripts. Each decision comes with a verbatim quote from the source.",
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
];

/** Small one-offs, kept apart from the real projects. */
export const DOODLES: Project[] = [
  {
    name: "Potkukelkka",
    url: "https://potkukelkka.timb.dev",
    githubUrl: "https://github.com/timborovkov/potkukelkka",
    state: "Live",
    description:
      "A one-off for Christmas 2026: a 3D browser game about delivering parcels by kicksled at the Helsinki Christmas market. Claude wrote all of it from a few short prompts.",
  },
  {
    name: "Finland’s economy in 3D",
    url: "https://finland-economy-2026.timb.dev",
    githubUrl: "https://github.com/timborovkov/finland-economy-2026",
    state: "Live",
    description:
      "An interactive 3D model of Finland’s economy, built from public statistics. It maps jobs, production, trade, and public money, and lets you test how a shock would spread between industries.",
  },
  {
    name: "Finnish substation",
    url: "https://finnish-substation.timb.dev",
    githubUrl: "https://github.com/timborovkov/finnish-substation-visualization",
    state: "Live",
    description:
      "A 3D model of a large Finnish electricity substation, explained for people who have never looked inside one. Take the tour, or open up a machine and pull it apart layer by layer.",
  },
  {
    name: "Economics atlas",
    url: "https://economics-atlas.timb.dev",
    githubUrl: "https://github.com/timborovkov/economics-atlas",
    state: "Live",
    description:
      "A drawn map of economics with 29 small simulations to play with, from coffee prices to bank failures. Behind it are 140 lessons with graphs you can drag, worked examples, and practice exams.",
  },
  {
    name: "Gradient Ascent",
    url: "https://gradient-ascent.timb.dev",
    githubUrl: "https://github.com/timborovkov/gradient-ascent",
    state: "Live",
    description:
      "A 3D game for learning AI, from school maths to open research. You climb a mountain of 19 islands, each with a lab to play with and short lessons, 133 in all.",
  },
];

/* ---------------------------------------------------------- Background */

export const BACKGROUND_SUMMARY =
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
    title: "Co-founder, Lead Developer",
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
    title: "Software developer",
    period: "2017 to 2018",
    location: "Helsinki",
    paragraphs: [],
  },
  {
    organisation: "own clients",
    title: "Freelance software developer",
    period: "2015 to 2019",
    paragraphs: [],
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
    detail: "Bachelor of Business Administration, finance and economy, in progress",
    period: "2021 to now",
  },
  {
    school: "Suomen Yrittäjäopisto",
    detail: "Vocational qualification in business information technology",
    period: "2020",
  },
];

export interface Hackathon {
  result: string;
  event: string;
  city: string;
  year: string;
  /** What we built. */
  project?: string;
  url?: string;
}

/** Wins and finals only; I have been to many more. */
export const HACKATHONS: Hackathon[] = [
  {
    result: "Winner",
    event: "The Build Room AI Mobile App Hackathon",
    city: "Leicester",
    year: "2026",
    project: "Daystride",
    url: "https://github.com/timborovkov/daystride",
  },
  {
    result: "Finalist",
    event: "LotusHacks",
    city: "Ho Chi Minh City",
    year: "2026",
    project: "Vernix",
  },
  {
    result: "Most innovative app, Huawei Challenge",
    event: "Junction",
    city: "Helsinki",
    year: "2021",
    project: "121Deals",
    url: "https://121-deals.vercel.app",
  },
  {
    result: "Winner",
    event: "Hack the Office",
    city: "Helsinki",
    year: "2016",
    project: "3ODEL",
    url: "https://www.caverion.com/newsroom/releases/2016/3odels-innovative-3d-visualisation-tool-for-property-data-wins-hack-the-office/",
  },
];

export const SKILLS: { area: string; items: string }[] = [
  { area: "Languages", items: "TypeScript, Go, Rust" },
  {
    area: "Product engineering",
    items: "Enterprise web apps, commerce platforms, integrations with existing business systems",
  },
  { area: "AI and data", items: "LLM applications, AI agents, data pipelines" },
  {
    area: "Machine learning",
    items: "Fine-tuning, quantization-aware training, distillation, model evaluation, PyTorch",
  },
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
