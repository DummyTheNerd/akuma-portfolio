
const researchInterests = [
  {
    number: "01",
    title: "Clinical and Medical Research",
    description:
      "Exploring clinical questions, disease processes, diagnostic approaches, and evidence-based interventions that contribute to improved patient care.",
  },
  {
    number: "02",
    title: "Public Health",
    description:
      "Developing an interest in disease prevention, epidemiology, health promotion, and population-level approaches to healthcare challenges.",
  },
  {
    number: "03",
    title: "Healthcare Technology",
    description:
      "Exploring how software, digital systems, and emerging technologies can support medical education, healthcare delivery, and clinical problem-solving.",
  },
  {
    number: "04",
    title: "Cybersecurity and Healthcare",
    description:
      "Investigating the importance of information security, privacy, and responsible technology practices in digital healthcare environments.",
  },
];

export default function Research() {
  return (
    <section
      id="research"
      className="section border-t border-white/10"
    >
      <div className="container">
        <div className="mb-14 max-w-2xl">
          <p className="section-label">Research & Academia</p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Questions, evidence, and{" "}
            <span className="text-accent">
              interdisciplinary exploration.
            </span>
          </h2>

          <p className="mt-6 leading-8 text-muted">
            Research is an important part of understanding problems,
            evaluating evidence, and developing better solutions. My
            interests span clinical medicine, public health, and the
            application of technology to healthcare.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {researchInterests.map((interest) => (
            <article
              key={interest.number}
              className="rounded-2xl border border-white/10 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 sm:p-8"
            >
              <div className="mb-7 flex items-center justify-between">
                <span className="font-mono text-sm text-accent">
                  {interest.number}
                </span>

                <span className="h-px w-14 bg-white/20" />
              </div>

              <h3 className="text-xl font-bold">
                {interest.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-muted">
                {interest.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-accent/20 bg-surface p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Academic development
          </p>

          <h3 className="mt-3 text-xl font-bold">
            From research interests to documented contributions.
          </h3>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
            This section will be expanded as research projects,
            academic presentations, publications, and other scholarly
            contributions become available.
          </p>
        </div>
      </div>
    </section>
  );
}
