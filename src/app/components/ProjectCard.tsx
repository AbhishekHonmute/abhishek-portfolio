import Link from "next/link";
import type { Project } from "../data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block rounded-xl border border-zinc-800 p-8 transition duration-300 hover:-translate-y-1 hover:border-zinc-600 hover:bg-zinc-900/30"
    >
      {/* Category */}
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-600">
        {project.category}
      </p>

      {/* Title */}
      <h3 className="mt-5 text-2xl font-semibold tracking-tight">
        {project.title}
      </h3>

      {/* Description */}
      <p className="mt-4 leading-7 text-zinc-400">
        {project.description}
      </p>

      {/* Technologies */}
      <div className="mt-6 flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-full border border-zinc-800 px-3 py-1 text-xs text-zinc-500"
          >
            {technology}
          </span>
        ))}
      </div>

      {/* Link */}
      <div className="mt-8 text-sm text-zinc-500 transition group-hover:text-white">
        View case study →
      </div>
    </Link>
  );
}