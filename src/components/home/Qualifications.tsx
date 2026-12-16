
const education = [
  {
    institution: "University of Nigeria, Nsukka",
    qualification: "Bachelor of Medicine and Bachelor of Surgery (MBBS)",
    period: "Expected 2027",
    category: "Medical Education",
    description:
      "Medical education and clinical training covering the foundational and clinical disciplines of medicine and surgery.",
  },
];

const technicalTraining = [
  "Networking Devices and Initial Configuration",
  "Network Technician Career Path",
  "Networking Basics",
  "Introduction to Cybersecurity",
  "Operating Systems Basics",
];

export default function Qualifications() {
  return (
    <section
      id="qualifications"
      className="section border-t border-white/10"
    >
      <div className="container">

        <div className="mb-14 max-w-2xl">
          <p className="section-label">Education & Development</p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Building a foundation through{" "}
            <span className="text-accent">education and continuous learning.</span>
          </h2>

          <p className="mt-6 leading-8 text-muted">
            My academic education and professional development reflect
            an ongoing commitment to medicine, technology, and
            interdisciplinary learning.
          </p>
        </div>

        {/* Formal education */}
        <div className="mb-14">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-xl font-bold">Formal Education</h3>
            <span className="font-mono text-xs text-muted">01</span>
          </div>

          <div className="space-y-4">
            {education.map((item) => (
              <article
                key={item.institution}
                className="rounded-2xl border border-white/10 bg-surface p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-5 sm:flex-row">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent-secondary">
                      {item.category}
                    </p>

                    <h4 className="mt-3 text-xl font-bold">
                      {item.qualification}
                    </h4>

                    <p className="mt-2 text-muted">
                      {item.institution}
                    </p>
                  </div>

                  <span className="h-fit w-fit rounded-full border border-accent/30 px-4 py-2 text-xs text-accent">
                    {item.period}
                  </span>
                </div>

                <p className="mt-6 max-w-3xl text-sm leading-7 text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Technical training */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-xl font-bold">
              Technical Training & Coursework
            </h3>

            <span className="font-mono text-xs text-muted">02</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {technicalTraining.map((course, index) => (
              <article
                key={course}
                className="rounded-xl border border-white/10 bg-surface p-5 transition-colors hover:border-accent/40"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono text-sm text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-xs text-muted">
                    Cisco Networking Academy
                  </span>
                </div>

                <h4 className="font-semibold leading-6">
                  {course}
                </h4>
              </article>
            ))}
          </div>

          <div className="mt-6">
            <a
              href="https://www.credly.com/users/iro-akuma/badges/credly"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-secondary"
            >
              View professional badges and credentials
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
