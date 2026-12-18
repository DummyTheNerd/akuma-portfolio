
export default function Contact() {
  return (
    <>
      <section
        id="contact"
        className="section border-t border-white/10"
      >
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl border border-accent/20 bg-surface px-6 py-16 text-center sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent-secondary/10 blur-3xl" />

            <div className="relative mx-auto max-w-2xl">
              <p className="section-label">
                Get in Touch
              </p>

              <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
                Let&apos;s connect and{" "}
                <span className="text-accent">
                  explore possibilities.
                </span>
              </h2>

              <p className="mt-6 leading-8 text-muted">
                I am interested in connecting with individuals,
                organisations, and communities working across medicine,
                technology, cybersecurity, research, and innovation.
                Whether you have an opportunity, an idea, or a shared
                interest, I welcome professional conversations.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <a
                  href="https://www.linkedin.com/in/akuma-iro-kalu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-accent px-7 py-3 font-semibold text-background transition-transform hover:-translate-y-1"
                >
                  Connect on LinkedIn
                </a>

                <a
                  href="#projects"
                  className="rounded-lg border border-white/20 px-7 py-3 font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  Explore My Work
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="container flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="#"
            className="text-lg font-bold tracking-tight"
          >
            AK<span className="text-accent">.</span>
          </a>

          <p className="text-sm text-muted">
            © {new Date().getFullYear()} Akuma Iro Kalu. All rights reserved.
          </p>

          <a
            href="#"
            className="text-sm text-muted transition-colors hover:text-accent"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
