import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-slate-200 bg-white shadow-[0_14px_40px_rgba(15,23,42,0.05)] transition duration-200 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        {project.image ? (
          <img
            alt={project.imageAlt ?? project.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            style={{ objectPosition: project.imagePosition ?? "center" }}
            src={project.image}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[linear-gradient(135deg,rgba(45,212,191,0.18),rgba(241,245,249,0.95))]">
            <p className="text-sm text-slate-400">Project image</p>
          </div>
        )}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.05),rgba(15,23,42,0.18))]" />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight text-slate-950">
            {project.title}
          </h3>
          <span className="whitespace-nowrap rounded-full border border-teal-100 bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-700">
            {project.year}
          </span>
        </div>

        <p className="mb-4 text-sm leading-6 text-slate-600">
          {project.description}
        </p>

        <div className="mb-5 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-500"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-4 border-t border-slate-100 pt-4">
          <Link
            className="inline-flex text-sm font-semibold text-slate-950 transition hover:text-teal-700"
            to={`/projects/${project.id}`}
          >
            View case study →
          </Link>
          <div className="ml-auto flex gap-3 text-xs font-medium text-slate-500">
            <a
              className="transition hover:text-slate-950"
              href={project.links.github}
            >
              GitHub
            </a>
            <a
              className="transition hover:text-slate-950"
              href={project.links.live}
            >
              Live
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
