
const writingCategories = [
  {
    number: "01",
    title: "Medical Writing",
    description:
      "Medical explanations, clinical learning notes, academic discussions, and educational resources covering medicine and healthcare.",
    category: "Medicine & Healthcare",
  },
  {
    number: "02",
    title: "Technology & Cybersecurity",
    description:
      "Technical tutorials, programming lessons, cybersecurity concepts, and reflections on practical technology development.",
    category: "Technology",
  },
  {
    number: "03",
    title: "Essays & Reflections",
    description:
      "Personal essays and intellectual explorations of philosophy, society, human behaviour, and other subjects of interest.",
    category: "Ideas & Philosophy",
  },
];

export default function Writing() {
  return (
    <section
      id="writing"
      className="section border-t border-white/10"
    >
      <div className="container">
        <div className="mb-14 max-w-2xl">
          <p className="section-label">Writing & Publications</p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Ideas expressed through{" "}
            <span className="text-accent">writing.</span>
          </h2>

          <p className="mt-6 leading-8 text-muted">
            A space for sharing knowledge, documenting ideas, and
            exploring subjects across medicine, technology, cybersecurity,
            and philosophy.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {writingCategories.map((item) => (
            <article
              key={item.number}
              className="group flex flex-col rounded-2xl border border-white/10 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 sm:p-7"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-mono text-sm text-accent">
                  {item.number}
                </span>

                <span className="h-px w-12 bg-white/20 transition-colors group-hover:bg-accent" />
              </div>

              <p className="text-xs font-semibold uppercase tracking-wider text-accent-secondary">
                {item.category}
              </p>

              <h3 className="mt-3 text-xl font-bold">
                {item.title}
              </h3>

              <p className="mt-4 flex-1 text-sm leading-7 text-muted">
                {item.description}
              </p>

              <div className="mt-8 border-t border-white/10 pt-5">
                <span className="text-xs font-medium text-muted">
                  Articles and publications will be added here.
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
