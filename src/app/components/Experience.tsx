const highlights = [
  {
    value: "3+",
    label: "Years Engineering",
  },
  {
    value: "Java 8 → 21",
    label: "Modernization",
  },
  {
    value: "70%",
    label: "API Performance Improvement",
  },
];

const technologies = [
  "Java",
  "Spring Boot",
  "Spring Security",
  "Hibernate",
  "Kafka",
  "JMS",
  "Oracle",
  "Spring Batch",
  "Docker",
  "OpenShift",
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-zinc-900"
    >
      <div className="mx-auto max-w-6xl px-6 py-32">

        {/* Section heading */}
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-600">
            Experience
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Building production systems.
          </h2>
        </div>

        {/* Company */}
        <div className="mt-16">

          <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-8 sm:flex-row sm:items-end">

            <div>
              <h3 className="text-2xl font-semibold">
                Citi
              </h3>

              <p className="mt-2 text-zinc-400">
                Technology Analyst C10
              </p>
            </div>

            <p className="text-sm text-zinc-500">
              Aug 2023 — Present
            </p>

          </div>

          {/* Metrics */}
          <div className="grid grid-cols-1 border-b border-zinc-800 sm:grid-cols-3">

            {highlights.map((highlight) => (
              <div
                key={highlight.label}
                className="border-b border-zinc-800 py-8 sm:border-b-0 sm:border-r sm:px-8 first:sm:pl-0 last:sm:border-r-0"
              >
                <p className="text-2xl font-semibold">
                  {highlight.value}
                </p>

                <p className="mt-2 text-sm text-zinc-500">
                  {highlight.label}
                </p>
              </div>
            ))}

          </div>

          {/* Description */}
          <div className="grid gap-12 py-12 md:grid-cols-[1fr_2fr]">

            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-zinc-600">
                Backend Engineering
              </p>
            </div>

            <div>
              <p className="leading-8 text-zinc-400">
                Working on backend services and API platforms in a
                production banking environment, with a focus on
                modernization, distributed systems, database performance
                and reliable service design.
              </p>

              <ul className="mt-8 space-y-5 text-zinc-400">

                <li className="flex gap-4">
                  <span className="mt-2 text-zinc-600">—</span>
                  <span>
                    Led the migration of a critical microservice from
                    Java 8 to Java 21, including modernization of
                    JPA/Hibernate inheritance mappings.
                  </span>
                </li>

                <li className="flex gap-4">
                  <span className="mt-2 text-zinc-600">—</span>
                  <span>
                    Migrated legacy Tibco APIs to modern Spring Boot
                    microservices.
                  </span>
                </li>

                <li className="flex gap-4">
                  <span className="mt-2 text-zinc-600">—</span>
                  <span>
                    Designed asynchronous backend flows using JMS
                    messaging and event-driven architecture.
                  </span>
                </li>

                <li className="flex gap-4">
                  <span className="mt-2 text-zinc-600">—</span>
                  <span>
                    Implemented Spring Batch housekeeping jobs with
                    distributed locking using ShedLock.
                  </span>
                </li>

                <li className="flex gap-4">
                  <span className="mt-2 text-zinc-600">—</span>
                  <span>
                    Identified missing Oracle SQL indexes and optimized
                    database access, reducing API response time by 70%.
                  </span>
                </li>

              </ul>
            </div>

          </div>

          {/* Technologies */}
          <div className="border-t border-zinc-800 pt-8">

            <p className="text-sm uppercase tracking-[0.2em] text-zinc-600">
              Technologies
            </p>

            <div className="mt-5 flex flex-wrap gap-2">

              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-zinc-800 px-3 py-1.5 text-xs text-zinc-500"
                >
                  {technology}
                </span>
              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}