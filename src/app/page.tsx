import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

export default function Home() {
  return (
    <main className="bg-[#050505] text-[#f5f5f5]">

      <Navbar />

      <Hero />

      {/* Experience */}
      <section
        id="experience"
        className="mx-auto max-w-6xl px-6 py-32"
      >
        <p className="text-sm font-medium text-zinc-500">
          EXPERIENCE
        </p>

        <h2 className="mt-4 text-3xl font-semibold">
          Building production systems.
        </h2>

        <div className="mt-12 border-t border-zinc-800 pt-8">
          <p className="text-xl font-medium">
            Citi
          </p>

          <p className="mt-2 text-zinc-400">
            Technology Analyst C10 · Aug 2023 – Present
          </p>

          <p className="mt-6 max-w-3xl leading-8 text-zinc-400">
            Backend engineering across Java, Spring Boot, microservices,
            messaging systems, database optimization and production
            modernization.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="mx-auto max-w-6xl px-6 py-32"
      >
        <p className="text-sm font-medium text-zinc-500">
          SELECTED WORK
        </p>

        <h2 className="mt-4 text-3xl font-semibold">
          Projects & engineering experiments.
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">

          <div className="rounded-xl border border-zinc-800 p-8">
            <p className="text-xl font-medium">
              Modern Java Thread Pools
            </p>

            <p className="mt-4 leading-7 text-zinc-400">
              Exploring Java concurrency, executor frameworks and
              virtual threads in Java 21.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 p-8">
            <p className="text-xl font-medium">
              Distributed Reminder System
            </p>

            <p className="mt-4 leading-7 text-zinc-400">
              Event-driven reminder architecture using Kafka,
              workers and fault-tolerant processing.
            </p>
          </div>

        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="mx-auto max-w-6xl px-6 py-32"
      >
        <p className="text-sm font-medium text-zinc-500">
          TECH STACK
        </p>

        <h2 className="mt-4 text-3xl font-semibold">
          Tools I work with.
        </h2>

        <div className="mt-10 flex flex-wrap gap-3">
          {[
            "Java",
            "Spring Boot",
            "Kafka",
            "Microservices",
            "Hibernate",
            "Oracle",
            "AWS",
            "Docker",
            "OpenShift",
            "SQL",
            "System Design",
            "DSA",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-zinc-800 px-4 py-2 text-sm text-zinc-400"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="mx-auto max-w-6xl px-6 py-32"
      >
        <p className="text-sm font-medium text-zinc-500">
          CONTACT
        </p>

        <h2 className="mt-4 text-4xl font-semibold">
          Let's build something.
        </h2>

        <p className="mt-6 max-w-xl text-zinc-400">
          Interested in backend engineering, distributed systems
          or interesting technical problems?
        </p>

        <div className="mt-8">
          <a
            href="mailto:honmuteabhishek@gmail.com"
            className="text-white underline underline-offset-4"
          >
            honmuteabhishek@gmail.com
          </a>
        </div>
      </section>

    </main>
  );
}