
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore software engineering, cybersecurity, and technology projects by Akuma Iro Kalu.",
};

export default function ProjectsPage() {
  return (
    <main>
      <Navbar />

      <section className="section min-h-screen">
        <div className="container">
          <div className="mb-14 max-w-3xl">
            <Link
              href="/"
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              ← Back to homepage
            </Link>

            <p className="section-label mt-10">
              Portfolio / Projects
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Projects and{" "}
              <span className="text-accent">technical exploration.</span>
            </h1>

            <p className="mt-6 leading-8 text-muted">
              This collection documents my software development,
              cybersecurity experiments, and ongoing technical learning.
              Projects will be expanded with detailed documentation,
              demonstrations, and source-code links as development
              progresses.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="rounded-2xl border border-white/10 bg-surface p-7 transition-colors hover:border-accent/40 sm:p-8"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono text-sm text-accent">
                    {project.number}
                  </span>

                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted">
                    {project.status}
                  </span>
                </div>

                <p className="text-xs font-semibold uppercase tracking-wider text-accent-secondary">
                  {project.category}
                </p>

                <h2 className="mt-3 text-2xl font-bold">
                  {project.title}
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md bg-background px-3 py-1.5 text-xs text-muted"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-secondary"
                >
                  Explore project
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="container flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="text-lg font-bold">
            AK<span className="text-accent">.</span>
          </Link>

          <p className="text-sm text-muted">
            © 2026 Akuma Iro Kalu. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

