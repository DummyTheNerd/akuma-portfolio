
const focusAreas = [
  {
    number: "01",
    title: "Medicine & Healthcare",
    description:
      "Developing clinical knowledge and understanding how technology can improve healthcare delivery, medical education, and patient outcomes.",
  },
  {
    number: "02",
    title: "Software Engineering",
    description:
      "Learning to design and build practical applications, with an emphasis on Python, application architecture, and problem-solving.",
  },
  {
    number: "03",
    title: "Cybersecurity",
    description:
      "Building foundational knowledge in networking, Linux, information security, and ethical hacking through structured learning and practical projects.",
  },
  {
    number: "04",
    title: "Research & Innovation",
    description:
      "Exploring research, critical thinking, and interdisciplinary approaches to solving problems in healthcare and technology.",
  },
];

export default function About() {
  return (
    <section id="about" className="section border-t border-white/10">
      <div className="container">
        <div className="mb-14 max-w-2xl">
          <p className="section-label">About Me</p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            A developing intersection of{" "}
            <span className="text-accent">knowledge</span>, curiosity, and
            practical skills.
          </h2>

          <p className="mt-6 leading-8 text-muted">
            I am Akuma Iro Kalu, a medical student interested in the
            relationship between healthcare, technology, and research.
            Alongside my medical education, I am developing skills in
            software engineering and cybersecurity.
          </p>

          <p className="mt-4 leading-8 text-muted">
            I believe that understanding problems across different disciplines
            creates opportunities to develop more useful solutions. This
            portfolio documents my learning process, projects, professional
            development, and evolving interests.
          </p>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-xl font-bold">Areas of Focus</h3>
          <span className="font-mono text-xs text-muted">01 — 04</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {focusAreas.map((area) => (
            <article
              key={area.number}
              className="rounded-xl border border-white/10 bg-surface p-6 transition-colors hover:border-accent/40"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono text-sm text-accent">
                  {area.number}
                </span>
                <span className="h-px w-12 bg-white/20" />
              </div>

              <h4 className="text-lg font-semibold">{area.title}</h4>

              <p className="mt-3 text-sm leading-7 text-muted">
                {area.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
