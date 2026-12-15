
export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="container relative grid min-h-[700px] items-center gap-16 py-24 lg:grid-cols-[1.15fr_0.85fr]">

        {/* Left column: Introduction */}
        <div>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-accent" />
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Welcome to my portfolio
            </p>
          </div>

          <h1 className="max-w-3xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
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

          <div className="mt-16 grid max-w-2xl grid-cols-2 gap-8 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div>
              <p className="text-xl font-bold text-foreground">Medicine</p>
              <p className="mt-1 text-sm text-muted">Clinical education</p>
            </div>

            <div>
              <p className="text-xl font-bold text-foreground">Technology</p>
              <p className="mt-1 text-sm text-muted">Software development</p>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-xl font-bold text-foreground">Cybersecurity</p>
              <p className="mt-1 text-sm text-muted">Continuous learning</p>
            </div>
          </div>
        </div>

        {/* Right column: Professional interest visual */}
        <div
          aria-label="Visual representation of medicine, software engineering and cybersecurity"
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-4 rounded-3xl bg-accent/5 blur-2xl" />

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface p-6 shadow-2xl shadow-black/20 sm:p-8">

            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  Areas of exploration
                </p>
                <h2 className="mt-2 text-xl font-bold">
                  Beyond the boundaries
                </h2>
              </div>

              <span className="rounded-full border border-accent/30 px-3 py-1 text-xs text-accent">
                Portfolio
              </span>
            </div>

            <div className="my-8 flex justify-center">
              <div className="flex h-40 w-40 items-center justify-center rounded-full border border-accent/30 bg-background shadow-[0_0_50px_rgba(56,189,248,0.10)]">
                <div className="flex h-28 w-28 items-center justify-center rounded-full border border-accent-secondary/30 bg-surface-light text-center">
                  <div>
                    <p className="text-3xl font-bold tracking-tight">AK</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted">
                      Learning
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl border border-white/10 bg-background/60 p-4">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-xl text-accent">
                    +
                  </span>
                  <div>
                    <p className="font-semibold">Medicine & Healthcare</p>
                    <p className="text-sm text-muted">
                      Clinical knowledge and innovation
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-background/60 p-4">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-secondary/10 font-mono text-lg text-accent-secondary">
                    {"</>"}
                  </span>
                  <div>
                    <p className="font-semibold">Software Engineering</p>
                    <p className="text-sm text-muted">
                      Building practical applications
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-background/60 p-4">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-xl text-accent">
                    ◈
                  </span>
                  <div>
                    <p className="font-semibold">Cybersecurity</p>
                    <p className="text-sm text-muted">
                      Security research and ethical hacking
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-muted">
              <span>Curiosity. Learning. Building.</span>
              <span className="font-mono text-accent">01 / 03</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
