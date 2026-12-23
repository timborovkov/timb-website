import {
  AGENT_SKILLS_URL,
  CAL_URL,
  CURRENT_PROJECTS,
  BACKGROUND_SUMMARY,
  DOODLES,
  EARLIER_PROJECTS,
  EDUCATION,
  EMAIL,
  EXPERIENCE,
  HACKATHONS,
  INTERESTS,
  INTRO,
  ML_PROJECTS,
  SITE,
  SKILLS,
  SOCIAL_LINKS,
  type Project,
  type Role,
} from "./constants";
import { RESEARCH_PROJECTS } from "./research";
import { SITE_DESCRIPTION, SITE_URL } from "./site";
import { getPosts } from "./writing";

function projectSummary(project: Project) {
  return `- [${project.name}](${project.url}): ${project.state}. ${project.description}`;
}

const AGENT_SKILLS_LINE = `Tim also shares the [skills he gives his coding agents](${AGENT_SKILLS_URL}).`;

function roleSummary(role: Role) {
  const when = role.period ? ` (${role.period})` : "";
  const organisation = role.url ? `[${role.organisation}](${role.url})` : role.organisation;
  return `- ${role.title}, ${organisation}${when}. ${role.paragraphs.join(" ")}`.trim();
}

function researchLines() {
  return RESEARCH_PROJECTS.map(
    (project) => `- [${project.name}](${SITE_URL}${project.path}): ${project.description}`,
  );
}

function writingLines() {
  const posts = getPosts();
  if (posts.length === 0) return [];
  return [
    "## Writing",
    ...posts.map(
      (post) =>
        `- [${post.title}](${SITE_URL}/writing/${post.slug}): ${post.date}. ${post.summary}`,
    ),
  ];
}

function contactLines() {
  return [
    "## Contact",
    `- [Email Tim](mailto:${EMAIL})`,
    `- [Book a conversation](${CAL_URL})`,
    ...SOCIAL_LINKS.map((link) => `- [${link.label}](${link.href})`),
  ];
}

export function llmsIndex() {
  return (
    [
      `# ${SITE.name}`,
      `> ${SITE_DESCRIPTION}`,
      "This is Tim's personal website, written in his own voice. Jobs and companies are under background; things he built on his own time are under projects. Archived projects and early research are labelled as such.",
      "## Pages",
      `- [Profile in Markdown](${SITE_URL}/index.md): Introduction, background, projects, interests, and contact links in one file. Generated from the same content as the site.`,
      `- [Home](${SITE_URL}/): Introduction and current projects.`,
      `- [Projects](${SITE_URL}/projects): Things Tim has built: current projects, machine learning, earlier projects, and doodles.`,
      `- [Background](${SITE_URL}/background): Experience, skills, education, and hackathons.`,
      `- [Writing](${SITE_URL}/writing): Articles, also available as [RSS](${SITE_URL}/writing/feed.xml).`,
      ...writingLines(),
      "## Experience",
      ...EXPERIENCE.map(roleSummary),
      "## Current projects",
      ...CURRENT_PROJECTS.map(projectSummary),
      "## Machine learning",
      ...ML_PROJECTS.map(projectSummary),
      "## Earlier projects",
      ...EARLIER_PROJECTS.map(projectSummary),
      "## Doodles",
      ...DOODLES.map(projectSummary),
      AGENT_SKILLS_LINE,
      "## Research",
      "These are exploratory projects seeking research conversations, not established services or products for sale.",
      ...researchLines(),
      ...contactLines(),
    ].join("\n\n") + "\n"
  );
}

function projectDetails(project: Project) {
  return [
    `### ${project.name}`,
    `Status: ${project.state}.`,
    project.description,
    `[${project.url === project.githubUrl ? "Source code" : "Project"}](${project.url})`,
    ...(project.githubUrl && project.githubUrl !== project.url
      ? [`[Source code](${project.githubUrl})`]
      : []),
  ].join("\n\n");
}

function roleDetails(role: Role) {
  return [
    `### ${role.title}, ${role.organisation}`,
    [role.period, role.location].filter(Boolean).join(". ") + ".",
    ...role.paragraphs,
    ...(role.url ? [`[${role.organisation}](${role.url})`] : []),
  ].join("\n\n");
}

export function profileMarkdown() {
  return (
    [
      `# ${SITE.name}`,
      `> ${SITE_DESCRIPTION}`,
      `Personal profile. Canonical page: ${SITE_URL}/`,
      "## About",
      INTRO.heading,
      ...INTRO.paragraphs,
      "## Background",
      BACKGROUND_SUMMARY,
      ...EXPERIENCE.map(roleDetails),
      "### Skills",
      ...SKILLS.map((skill) => `- ${skill.area}: ${skill.items}`),
      "### Education",
      ...EDUCATION.map((entry) =>
        [entry.school, entry.detail, entry.period].filter(Boolean).join(", "),
      ),
      "### Hackathon results",
      ...HACKATHONS.map(
        (hackathon) =>
          `- ${hackathon.result}, ${hackathon.event}, ${hackathon.city}, ${hackathon.year}` +
          (hackathon.project ? `, with ${hackathon.project}.` : "."),
      ),
      "## Current projects",
      ...CURRENT_PROJECTS.map(projectDetails),
      "## Machine learning",
      ...ML_PROJECTS.map(projectDetails),
      "## Earlier projects",
      ...EARLIER_PROJECTS.map(projectDetails),
      "## Doodles",
      ...DOODLES.map(projectDetails),
      AGENT_SKILLS_LINE,
      "## Research",
      ...researchLines(),
      ...writingLines(),
      "## Interests",
      INTERESTS.join(", ") + ".",
      ...contactLines(),
    ].join("\n\n") + "\n"
  );
}
