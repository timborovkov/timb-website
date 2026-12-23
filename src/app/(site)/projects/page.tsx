import type { Metadata } from "next";
import Link from "next/link";
import { ProjectList } from "@/components/project-list";
import {
  CURRENT_PROJECTS,
  DOODLES,
  EARLIER_PROJECTS,
  ML_PROJECTS,
  SOCIAL_LINKS,
} from "@/lib/constants";
import { SITE_URL } from "@/lib/site";

const description =
  "Products, tools, and experiments Tim Borovkov has built, most of them open source: The Timeline, AI Plan Index, a fine-tuned language model, and a few doodles.";

const GITHUB_URL = SOCIAL_LINKS.find((link) => link.label === "GitHub")!.href;
const AGENT_SKILLS_URL = "https://github.com/timborovkov/tims-agent-skills";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: `${SITE_URL}/projects` },
  openGraph: { title: "Projects | Tim Borovkov", description, url: `${SITE_URL}/projects` },
};

export default function ProjectsPage() {
  return (
    <>
      <h1 className="page-title">Projects</h1>
      <p className="lede mt-4">
        Things I’ve built on my own time, most of them open source. The companies I’ve worked at are
        under <Link href="/background">background</Link>.
      </p>

      <section className="mt-14" aria-labelledby="projects-current">
        <h2 id="projects-current" className="section-title mb-4">
          Current
        </h2>
        <ProjectList projects={CURRENT_PROJECTS} />
      </section>

      <section className="mt-14" aria-labelledby="projects-ml">
        <h2 id="projects-ml" className="section-title mb-4">
          Machine learning
        </h2>
        <ProjectList projects={ML_PROJECTS} />
      </section>

      <section className="mt-14" aria-labelledby="projects-earlier">
        <h2 id="projects-earlier" className="section-title mb-4">
          Earlier
        </h2>
        <ProjectList projects={EARLIER_PROJECTS} />
      </section>

      <section className="mt-14" aria-labelledby="projects-doodles">
        <h2 id="projects-doodles" className="section-title mb-4">
          Doodles
        </h2>
        <ProjectList projects={DOODLES} />
        <p className="mt-5 text-[0.9375rem] text-muted">
          Not everything, of course. The rest is on{" "}
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>{" "}
          or lost to history. I also share the{" "}
          <a href={AGENT_SKILLS_URL} target="_blank" rel="noopener noreferrer">
            skills I give my coding agents
          </a>
          .
        </p>
      </section>
    </>
  );
}
