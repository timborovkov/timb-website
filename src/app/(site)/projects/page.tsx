import type { Metadata } from "next";
import Link from "next/link";
import { ProjectList } from "@/components/project-list";
import { CURRENT_PROJECTS, EARLIER_PROJECTS, SOCIAL_LINKS } from "@/lib/constants";
import { SITE_URL } from "@/lib/site";

const description =
  "Products, tools, and experiments Tim Borovkov has built, most of them open source: The Timeline, agent skills, AI Plan Index, and earlier work.";

const GITHUB_URL = SOCIAL_LINKS.find((link) => link.label === "GitHub")!.href;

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

      <section className="mt-14" aria-labelledby="projects-earlier">
        <h2 id="projects-earlier" className="section-title mb-4">
          Earlier
        </h2>
        <ProjectList projects={EARLIER_PROJECTS} />
        <p className="mt-5 text-[0.9375rem] text-muted">
          This page covers recent work, the projects I’m proudest of. I’ve been building software
          since 2012; older projects are on{" "}
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          , and the companies I started along the way are under{" "}
          <Link href="/background">background</Link>.
        </p>
      </section>
    </>
  );
}
