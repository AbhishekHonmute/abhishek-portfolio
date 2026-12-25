import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";

export default function Home() {
  return (
    <main className="bg-[#050505] text-[#f5f5f5]">

      <Navbar />

      <Hero />

      <Experience />

      <Projects />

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
            "SQL",
            "Spring Boot",
            "Spring Integration",
            "Hibernate",
            "Kafka",
            "JUnit",
            "Mockito",
            "Oracle SQL",
            "PostgreSQL",
            "Redis",
            "MongoDB",
            "Docker",
            "Kubernetes",
            "OpenShift",
            "Jenkins",
            "Splunk",
            "Linux",
            "Maven",
            "Gradle",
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

        <div className="mt-8 flex flex-col gap-3 text-white">
          <a
            href="mailto:honmuteabhishek@gmail.com"
            className="underline underline-offset-4"
          >
            honmuteabhishek@gmail.com
          </a>
          <a
            href="tel:+919370849609"
            className="underline underline-offset-4"
          >
            +91 9370849609
          </a>
        </div>
      </section>

    </main>
  );
}