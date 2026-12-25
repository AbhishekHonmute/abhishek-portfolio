const highlights = [
  {
    value: "4+",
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

const roles = [
  {
    title: "Technology Analyst C10",
    place: "Citi · Pune, India",
    dates: "Aug 2023 — Present",
    focus: "Backend Engineering",
    summary:
      "Building backend services and API platforms in a production banking environment, with a focus on modernization, event-driven design, database performance, and secure customer servicing.",
    bullets: [
      "Optimized database performance by adding missing Oracle SQL indexes, reducing a critical API response time by 70% in Customer Servicing applications.",
      "Designed an asynchronous event-driven microservice with JMS queues, decoupling request processing from downstream systems in risk management workflows.",
      "Implemented distributed housekeeping jobs with Spring Batch and ShedLock so cleanup of Oracle backlog data runs on a single instance across deployments.",
      "Built a Spring Boot API with multi-factor authentication for updates to customer-sensitive information, aligned with enterprise banking security standards.",
      "Led migration of enterprise APIs from Tibco to Spring Boot microservices, improving maintainability and observability.",
      "Led migration of a critical microservice from Java 8 to Java 21, replacing an incorrect discriminator-based JPA single-table mapping with a unified association model.",
    ],
  },
  {
    title: "Technology Analyst C09",
    place: "Citi · Pune, India",
    dates: "Jul 2022 — Aug 2023",
    focus: "Platform & Delivery",
    summary:
      "Worked on financial markets systems, Kafka-based service communication, and the move of microservices onto modern build and release pipelines.",
    bullets: [
      "Architected a Kafka-based transaction filtering service for inter-service communication and real-time processing across financial markets teams.",
      "Onboarded microservices to modern CI/CD pipelines, automating build, test, and deployment workflows.",
      "Joined planning, requirements, and delivery with cross-functional teams, and supported production deployments.",
    ],
  },
];

const technologies = [
  "Java",
  "Spring Boot",
  "Spring Integration",
  "Hibernate",
  "Kafka",
  "JMS",
  "Oracle SQL",
  "PostgreSQL",
  "Redis",
  "MongoDB",
  "Spring Batch",
  "Docker",
  "Kubernetes",
  "OpenShift",
  "Jenkins",
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-zinc-900"
    >
      <div className="mx-auto max-w-6xl px-6 py-32">

        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-600">
            Experience
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Building production systems.
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 border-y border-zinc-800 sm:grid-cols-3">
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

        {roles.map((role) => (
          <div key={role.title} className="mt-16">
            <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-8 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-2xl font-semibold">
                  Citi
                </h3>

                <p className="mt-2 text-zinc-400">
                  {role.title}
                </p>

                <p className="mt-1 text-sm text-zinc-500">
                  {role.place}
                </p>
              </div>

              <p className="text-sm text-zinc-500">
                {role.dates}
              </p>
            </div>

            <div className="grid gap-12 py-12 md:grid-cols-[1fr_2fr]">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-zinc-600">
                  {role.focus}
                </p>
              </div>

              <div>
                <p className="leading-8 text-zinc-400">
                  {role.summary}
                </p>

                <ul className="mt-8 space-y-5 text-zinc-400">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-4">
                      <span className="mt-2 text-zinc-600">—</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}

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

        <div className="mt-16 border-t border-zinc-800 pt-12">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-600">
            Education
          </p>

          <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-2xl font-semibold">
                College of Engineering, Pune
              </h3>

              <p className="mt-2 text-zinc-400">
                B.Tech. in Computer Engineering
              </p>
            </div>

            <p className="text-sm text-zinc-500">
              2018 — 2022
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
