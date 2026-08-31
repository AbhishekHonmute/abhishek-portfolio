export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.03] blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-6 py-32">

        {/* Availability */}
        <div className="mb-8 flex items-center gap-2 text-sm text-zinc-400">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          Open to interesting engineering opportunities
        </div>

        {/* Name */}
        <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
          Abhishek Honmute
        </p>

        {/* Main heading */}
        <h1 className="max-w-5xl text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
          Backend Engineer
          <br />
          building scalable systems
          <br />
          <span className="text-zinc-500">with Java.</span>
        </h1>

        {/* Description */}
        <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
          I build and modernize production backend systems using Java,
          Spring Boot, microservices and distributed technologies,
          with a focus on reliability, performance and clean architecture.
        </p>

        {/* Technology tags */}
        <div className="mt-8 flex flex-wrap gap-2">
          {[
            "Java",
            "Spring Boot",
            "Kafka",
            "Microservices",
            "AWS",
          ].map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-zinc-800 px-3 py-1.5 text-xs text-zinc-400"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap gap-4">

          <a
            href="#projects"
            className="rounded-lg bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-zinc-200"
          >
            View my work →
          </a>

          <a
            href="/resume.pdf"
            className="rounded-lg border border-zinc-800 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-900"
          >
            Download resume
          </a>

        </div>

        {/* Social links */}
        <div className="mt-10 flex gap-6 text-sm text-zinc-500">

          <a
            href="https://github.com/AbhishekHonmute"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            GitHub ↗
          </a>

          <a
            href="https://linkedin.com/in/abhishekhonmute/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            LinkedIn ↗
          </a>

          <a
            href="mailto:honmuteabhishek@gmail.com"
            className="transition hover:text-white"
          >
            Email ↗
          </a>

        </div>
        <div className="mt-24 border-t border-zinc-900 pt-6">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-600">
                Java · Spring Boot · Distributed Systems · Cloud
            </p>
        </div>

      </div>
    </section>
  );
}