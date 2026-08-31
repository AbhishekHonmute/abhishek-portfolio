export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-[#f5f5f5]">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-24">
        
        <p className="mb-6 text-sm font-medium text-zinc-400">
          Technology Analyst C10 · Citi
        </p>

        <h1 className="max-w-4xl text-5xl font-semibold tracking-tight md:text-7xl">
          Building scalable
          <br />
          backend systems with Java.
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
          Backend engineer focused on Java, Spring Boot, microservices,
          distributed systems and production modernization.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-zinc-200"
          >
            View my work
          </a>

          <a
            href="#contact"
            className="rounded-lg border border-zinc-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-900"
          >
            Contact me
          </a>
        </div>

      </section>
    </main>
  );
}