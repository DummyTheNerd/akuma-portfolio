
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import { projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <Navbar />

      <section className="section min-h-screen">
        <div className="container">
          <Link
            href="/projects"
            className="text-sm text-muted transition-colors hover:text-accent"
          >
            ← Back to all projects
          </Link>

          <div className="mt-12 max-w-4xl">
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-mono text-sm text-accent">
                PROJECT / {project.number}
              </span>

              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted">
                {project.status}
              </span>
            </div>

            <p className="section-label mt-8">
              {project.category}
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-muted">
              {project.description}
            </p>
          </div>

          <div className="mt-16 grid gap-12 border-t border-white/10 pt-10 lg:grid-cols-[2fr_1fr]">
            <div>
              <p className="section-label">01 / Overview</p>

              <h2 className="mt-4 text-2xl font-bold">
                About this project
              </h2>

              <p className="mt-6 leading-8 text-muted">
                {project.overview}
              </p>

              <div className="mt-12">
                <p className="section-label">02 / Development</p>

                <h2 className="mt-4 text-2xl font-bold">
                  Current progress
                </h2>

                <p className="mt-6 leading-8 text-muted">
                  This project is part of my ongoing technical
                  development. Its implementation and documentation
                  will be expanded as development progresses.
                </p>
              </div>
            </div>

            <aside className="h-fit rounded-2xl border border-white/10 bg-surface p-6">
              <p className="section-label">Project information</p>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-wider text-muted">
                  Category
                </p>
                <p className="mt-2 font-semibold">
                  {project.category}
                </p>
              </div>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-wider text-muted">
                  Status
                </p>
                <p className="mt-2 font-semibold">
                  {project.status}
                </p>
              </div>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-wider text-muted">
                  Technologies and concepts
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md bg-background px-3 py-2 text-xs text-muted"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <div className="mt-16 border-t border-white/10 pt-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-secondary"
            >
              ← Explore other projects
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
