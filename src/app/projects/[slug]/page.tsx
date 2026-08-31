import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const project = projects.find(
    (project) => project.slug === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#050505] text-[#f5f5f5]">

      {/* Navigation */}
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8">

        <Link
          href="/"
          className="text-sm text-zinc-500 transition hover:text-white"
        >
          ← Back home
        </Link>

        <span className="text-sm font-semibold">
          AH
        </span>

      </nav>

      {/* Header */}
      <section className="mx-auto max-w-4xl px-6 pb-20 pt-24">

        <p className="text-sm uppercase tracking-[0.2em] text-zinc-600">
          {project.category}
        </p>

        <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl">
          {project.title}
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-8 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-zinc-800 px-3 py-1.5 text-xs text-zinc-500"
            >
              {technology}
            </span>
          ))}
        </div>

      </section>

      {/* Content */}
      <article className="mx-auto max-w-4xl px-6 pb-32">

        <h2 className="text-2xl font-semibold">
        Overview
        </h2>

        <p className="mt-6 leading-8 text-zinc-400">
        {project.details.overview}
        </p>

                <h2 className="text-2xl font-semibold">
        Problem
        </h2>

        <p className="mt-6 leading-8 text-zinc-400">
        {project.details.problem}
        </p>

                <h2 className="text-2xl font-semibold">
        Approach
        </h2>

        <p className="mt-6 leading-8 text-zinc-400">
        {project.details.approach}
        </p>

        <div className="mt-20 border-t border-zinc-900 pt-16"> 
            <h2 className="text-2xl font-semibold"> Key Takeaways </h2> 
            <ul className="mt-6 space-y-4 text-zinc-400">
            {project.details.takeaways.map((takeaway) => (
                <li key={takeaway}>
                — {takeaway}
                </li>
            ))}
            </ul>
        </div>

      </article>

    </main>
  );
}