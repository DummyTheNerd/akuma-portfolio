
import Link from "next/link";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="section border-t border-white/10"
    >
      <div className="container">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="section-label">Selected Work</p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Projects, experiments, and{" "}
              <span className="text-accent">
                practical learning.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-muted">
              A collection of projects through which I explore software
              engineering, cybersecurity, healthcare technology, and
              practical problem-solving.
            </p>
          </div>

          <p className="font-mono text-xs text-muted">
            PORTFOLIO / PROJECTS
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col rounded-2xl border border-white/10 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-mono text-sm text-accent">
                  {project.number}
                </span>

                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted">
                  {project.status}
                </span>
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent-secondary">
                {project.category}
              </p>

              <h3 className="mt-3 text-xl font-bold">
                {project.title}
              </h3>

              <p className="mt-4 flex-1 text-sm leading-7 text-muted">
                {project.description}
              </p>

              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                  Technologies and concepts
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md bg-background px-3 py-1.5 text-xs text-muted"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href={`/projects/${project.slug}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-secondary"
              >
                View project details
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
          >
            Explore all projects
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
