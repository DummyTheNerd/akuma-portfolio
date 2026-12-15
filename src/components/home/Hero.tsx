
export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="container relative flex min-h-[650px] flex-col justify-center py-24">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-10 bg-accent" />
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Welcome to my portfolio
          </p>
        </div>

        <h1 className="max-w-4xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
          Exploring the intersection of{" "}
          <span className="text-accent">Medicine</span> and{" "}
          <span className="text-accent-secondary">Technology.</span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-muted">
          I am Akuma Iro Kalu, a medical student with a growing interest in
          software engineering, cybersecurity, healthcare innovation, and
          research. I am focused on learning, building practical solutions,
          and applying technology to real-world problems.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-accent px-6 py-3 font-semibold text-background transition-transform hover:-translate-y-1"
          >
            Explore My Projects
          </a>

          <a
            href="#about"
            className="rounded-lg border border-white/20 px-6 py-3 font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            More About Me
          </a>
        </div>

        <div className="mt-20 grid max-w-2xl grid-cols-2 gap-8 border-t border-white/10 pt-8 sm:grid-cols-3">
          <div>
            <p className="text-2xl font-bold text-foreground">Medicine</p>
            <p className="mt-1 text-sm text-muted">Clinical education</p>
          </div>

          <div>
            <p className="text-2xl font-bold text-foreground">Technology</p>
            <p className="mt-1 text-sm text-muted">Software development</p>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className="text-2xl font-bold text-foreground">Cybersecurity</p>
            <p className="mt-1 text-sm text-muted">Continuous learning</p>
          </div>
        </div>
      </div>
    </section>
  );
}
