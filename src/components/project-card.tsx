import type { Project, ProjectStatus } from "@/lib/constants";

interface ProjectCardProps {
  project: Project;
}

const STATUS_META: Record<ProjectStatus, { label: string; classes: string }> = {
  live: { label: "Live", classes: "bg-emerald-500/15 text-emerald-400" },
  "coming-soon": { label: "Coming Soon", classes: "bg-amber-500/15 text-amber-400" },
  piloting: { label: "Piloting", classes: "bg-amber-500/15 text-amber-400" },
  ongoing: { label: "Ongoing", classes: "bg-sky-500/15 text-sky-400" },
  "former-role": { label: "Former role", classes: "bg-white/10 text-muted" },
  archived: { label: "Archived", classes: "bg-white/10 text-muted" },
};

function GithubGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  const onGithub = project.url.includes("github.com");
  const isClickable = project.status !== "coming-soon";
  const status = STATUS_META[project.status];
  const displayName = project.displayName ?? project.name;
  const actionLabel = onGithub ? "View on GitHub" : "Visit project";

  return (
    <article
      className={`group relative grid gap-5 border-t border-border py-8 transition-colors hover:border-accent sm:grid-cols-[minmax(0,1fr)_minmax(16rem,0.9fr)] sm:gap-12 sm:py-10 ${
        project.featured ? "sm:py-14" : ""
      }`}
    >
      {isClickable && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 z-10"
        />
      )}

      <div className="relative">
        <div className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
          <span>{project.category}</span>
          <span aria-hidden className="text-border">
            /
          </span>
          <span className={status.classes.replace(/bg-[^ ]+\s?/, "")}>{status.label}</span>
        </div>
        <h3
          className={`font-display font-semibold tracking-[-0.03em] ${project.featured ? "text-4xl sm:text-6xl" : "text-3xl sm:text-4xl"}`}
        >
          {displayName}
        </h3>
      </div>

      <div className="relative flex flex-col items-start sm:pt-8">
        <p className="max-w-xl font-medium leading-relaxed text-foreground">
          {project.contribution}
        </p>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">{project.description}</p>
        <div className="relative z-20 mt-5 flex flex-wrap items-center gap-4 text-sm">
          {project.openSource && project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${displayName} source on GitHub`}
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
            >
              <GithubGlyph className="size-3.5" />
              Source
            </a>
          )}
          {project.openSource && !project.githubUrl && (
            <span className="inline-flex items-center gap-1.5 text-muted">
              <GithubGlyph className="size-3.5" />
              Source
            </span>
          )}
          {isClickable && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={onGithub ? `${displayName} on GitHub` : `Visit ${displayName}`}
              className="flex min-h-11 items-center gap-2 text-accent transition-transform group-hover:translate-x-1"
            >
              <span>{actionLabel}</span>
              <svg viewBox="0 0 16 16" fill="currentColor" className="size-4" aria-hidden>
                <path d="M6.22 3.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 0 1 0-1.06Z" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
