import type { Project } from "@/lib/constants";

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {projects.map((project) => (
        <li key={project.name} className="py-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6">
            <h3 className="text-[1.0625rem]">
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                {project.name}
              </a>
            </h3>
            <p className="text-sm text-muted">
              {project.state}
              {project.githubUrl && project.githubUrl !== project.url && (
                <>
                  ,{" "}
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    source
                  </a>
                </>
              )}
            </p>
          </div>
          <p className="mt-1.5">{project.description}</p>
        </li>
      ))}
    </ul>
  );
}
