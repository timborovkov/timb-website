import type { Metadata } from "next";
import Link from "next/link";
import { ProjectList } from "@/components/project-list";
import { CURRENT_PROJECTS, EARLIER_PROJECTS } from "@/lib/constants";
import { RESEARCH_PROJECTS } from "@/lib/research";
import { SITE_URL } from "@/lib/site";

const description =
  "Products, tools, and experiments Tim Borovkov has built, most of them open source: The Timeline, agent skills, AI Plan Index, and earlier work.";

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
        on my <Link href="/cv">CV</Link>.
      </p>

      <section className="mt-14" aria-labelledby="projects-current">
        <h2 id="projects-current" className="section-title mb-4">
          Current
        </h2>
        <ProjectList projects={CURRENT_PROJECTS} />
      </section>

      <section className="mt-14" aria-labelledby="projects-research">
        <h2 id="projects-research" className="section-title">
          Research
        </h2>
        <p className="mb-4 mt-1 text-muted">
          Early ideas I’m testing through conversations, not products for sale.
        </p>
        <ul className="divide-y divide-rule border-y border-rule">
          {RESEARCH_PROJECTS.map((project) => (
            <li key={project.path} className="py-5">
              <h3 className="text-[1.0625rem]">
                <Link href={project.path}>{project.name}</Link>
              </h3>
              <p className="mt-1.5">{project.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14" aria-labelledby="projects-earlier">
        <h2 id="projects-earlier" className="section-title mb-4">
          Earlier
        </h2>
        <ProjectList projects={EARLIER_PROJECTS} />
      </section>
    </>
  );
}
