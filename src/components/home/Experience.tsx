
const experiences = [
  {
    number: "01",
    category: "Medical Education",
    role: "Medical Student",
    organization: "University of Nigeria, Nsukka",
    description:
      "Pursuing medical education and clinical training, developing knowledge and competencies across medicine, surgery, and related clinical disciplines.",
    areas: ["Medicine", "Surgery", "Clinical Training"],
    status: "Ongoing",
  },
  {
    number: "02",
    category: "Software Development",
    role: "Independent Software Developer",
    organization: "Personal Projects & Technical Learning",
    description:
      "Developing practical programming skills through Python applications and web development. Exploring software architecture, object-oriented programming, testing, and application design.",
    areas: ["Python", "TypeScript", "Next.js", "Git"],
    status: "Ongoing",
  },
  {
    number: "03",
    category: "Cybersecurity",
    role: "Independent Cybersecurity Learner",
    organization: "Technical Training & Practical Labs",
    description:
      "Building foundational cybersecurity knowledge through networking, Linux, operating systems, security concepts, and practical exercises in controlled learning environments.",
    areas: ["Networking", "Linux", "Ethical Hacking", "Security Fundamentals"],
    status: "Ongoing",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="section border-t border-white/10"
    >
      <div className="container">
        <div className="mb-14 max-w-2xl">
          <p className="section-label">
            Professional Development
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Learning, developing, and{" "}
            <span className="text-accent">
              building practical experience.
            </span>
          </h2>

          <p className="mt-6 leading-8 text-muted">
            My professional development is shaped by medical education,
            independent technical projects, and structured cybersecurity
            learning. These experiences reflect my commitment to continuous
            learning and interdisciplinary problem-solving.
          </p>
        </div>

        <div className="relative space-y-6">
          <div className="absolute bottom-8 .left-\[19px\] {
 left: 19px;
} top-8 hidden w-px bg-white/10 sm:block" />

          {experiences.map((experience) => (
            <article
              key={experience.number}
              className="relative grid gap-6 rounded-2xl border border-white/10 bg-surface p-6 transition-colors hover:border-accent/40 sm:grid-cols-[48px_1fr] sm:p-8"
            >
              <div className="relative z-10 hidden h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-background font-mono text-xs text-accent sm:flex">
                {experience.number}
              </div>

              <div>
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent-secondary">
                      {experience.category}
                    </p>

                    <h3 className="mt-2 text-xl font-bold">
                      {experience.role}
                    </h3>

                    <p className="mt-1 text-sm text-muted">
                      {experience.organization}
                    </p>
                  </div>

                  <span className="w-fit rounded-full border border-accent/30 px-3 py-1.5 text-xs text-accent">
                    {experience.status}
                  </span>
                </div>

                <p className="mt-5 max-w-3xl text-sm leading-7 text-muted">
                  {experience.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {experience.areas.map((area) => (
                    <span
                      key={area}
                      className="rounded-md bg-background px-3 py-1.5 text-xs text-muted"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
