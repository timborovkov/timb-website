import {
  BIO_LEAD,
  BIO_SECTIONS,
  CAL_URL,
  CURRENT_PROJECTS,
  EARLIER_PROJECTS,
  EMAIL,
  INTERESTS,
  MISSION,
  SITE,
  SOCIAL_LINKS,
  TECHNICAL_BACKGROUND,
  type Project,
} from "./constants";
import { RESEARCH_PROJECTS } from "./research";
import { SITE_DESCRIPTION, SITE_URL } from "./site";

function projectLink(project: Project) {
  // Archived projects point to their source rather than a retired product domain.
  return project.status === "archived" && project.githubUrl ? project.githubUrl : project.url;
}

function projectSummary(project: Project) {
  return `- [${project.displayName ?? project.name}](${projectLink(project)}): ${project.status.replaceAll("-", " ")}. ${project.contribution} ${project.description}`;
}

export function llmsIndex() {
  return (
    [
      `# ${SITE.name}`,
      `> ${SITE_DESCRIPTION}`,
      "This is Tim's personal website. Project descriptions are written in his own voice. Current work, former roles, archived projects, and early research are labelled separately.",
      "## Profile",
      `- [Profile in Markdown](${SITE_URL}/index.md): Biography, technical background, project contributions, interests, mission, and contact links. Generated from the same content as the homepage.`,
      `- [Personal website](${SITE_URL}/): The human-readable version of the profile.`,
      "## Current work",
      ...CURRENT_PROJECTS.map(projectSummary),
      "## Earlier work",
      ...EARLIER_PROJECTS.map(projectSummary),
      "## Research",
      "These are exploratory projects seeking research conversations, not established services or products for sale.",
      ...RESEARCH_PROJECTS.map(
        (project) => `- [${project.name}](${SITE_URL}${project.path}): ${project.description}`,
      ),
      "## Contact",
      `- [Email Tim](mailto:${EMAIL})`,
      `- [Book a conversation](${CAL_URL})`,
      ...SOCIAL_LINKS.map((link) => `- [${link.label}](${link.href})`),
    ].join("\n\n") + "\n"
  );
}

function projectDetails(project: Project) {
  return [
    `### ${project.displayName ?? project.name}`,
    `Status: ${project.status.replaceAll("-", " ")}. Category: ${project.category}.`,
    project.contribution,
    project.description,
    `[${project.status === "archived" ? "Source code" : "Project"}](${projectLink(project)})`,
    ...(project.githubUrl && project.githubUrl !== projectLink(project)
      ? [`[Source code](${project.githubUrl})`]
      : []),
  ].join("\n\n");
}

export function profileMarkdown() {
  return (
    [
      `# ${SITE.name}`,
      `> ${SITE_DESCRIPTION}`,
      `Personal profile. Canonical page: ${SITE_URL}/`,
      SITE.tagline,
      "## About",
      BIO_LEAD,
      TECHNICAL_BACKGROUND,
      ...BIO_SECTIONS.flatMap((section) => [`### ${section.heading}`, ...section.paragraphs]),
      "## Current work",
      ...CURRENT_PROJECTS.map(projectDetails),
      "## Earlier work",
      ...EARLIER_PROJECTS.map(projectDetails),
      "## Research",
      ...RESEARCH_PROJECTS.map(
        (project) => `- [${project.name}](${SITE_URL}${project.path}): ${project.description}`,
      ),
      "## Mission",
      MISSION.heading,
      MISSION.body,
      "## Interests",
      INTERESTS.join(", ") + ".",
      "## Contact",
      `- [Email Tim](mailto:${EMAIL})`,
      `- [Book a conversation](${CAL_URL})`,
      ...SOCIAL_LINKS.map((link) => `- [${link.label}](${link.href})`),
    ].join("\n\n") + "\n"
  );
}
