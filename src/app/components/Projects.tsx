import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  return (
    <section
      id="projects"
      className="border-t border-zinc-900"
    >
      <div className="mx-auto max-w-6xl px-6 py-32">

        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-600">
            Selected Work
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Projects & engineering experiments.
          </h2>

          <p className="mt-6 leading-8 text-zinc-400">
            A collection of systems, experiments and technical
            deep-dives exploring backend engineering, distributed
            systems, Java and cloud architecture.
          </p>
        </div>

        {/* Project grid */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
            />
          ))}
        </div>

      </div>
    </section>
  );
}