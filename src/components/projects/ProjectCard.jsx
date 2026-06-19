import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  const isPreview = Boolean(project.isPreview);

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-4xl border bg-white shadow-[0_14px_40px_rgba(15,23,42,0.05)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(15,23,42,0.06)] ${
        isPreview
          ? "border-dashed border-teal-300"
          : "border-slate-200 hover:border-slate-200"
      }`}
    >
      <div
        className={`relative aspect-4/3 overflow-hidden ${
          isPreview
            ? "bg-[linear-gradient(135deg,rgba(45,212,191,0.08),rgba(241,245,249,0.96))]"
            : "bg-slate-100"
        }`}
      >
        {!isPreview && project.image ? (
          <img
            alt={project.imageAlt ?? project.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            style={{ objectPosition: project.imagePosition ?? "center" }}
            src={project.image}
          />
        ) : (
          <div className="flex h-full items-center justify-center p-4">
            <div className="w-full rounded-3xl border border-white/70 bg-white/80 p-5 shadow-sm backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-teal-600">
                {isPreview ? "Preview" : "Project image"}
              </p>
              <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-5">
                <p className="text-sm font-medium text-slate-500">
                  {project.role}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-900">
                  {project.title}
                </h3>
              </div>
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.02),rgba(15,23,42,0.08))]" />

        <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-white/80 p-4 backdrop-blur-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
            {project.role}
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-900">
            {project.title}
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-start justify-between gap-3">
          <p className="text-sm font-medium text-slate-500">{project.year}</p>
          <span
            className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
              isPreview
                ? "border border-teal-200 bg-teal-50 text-teal-700"
                : "border border-slate-200 bg-slate-50 text-slate-500"
            }`}
          >
            {isPreview ? "Placeholder" : "Case study"}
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
          {isPreview ? (
            <span className="inline-flex text-sm font-semibold text-slate-500">
              Project Overview
            </span>
          ) : (
            <Link
              className="inline-flex text-sm font-semibold text-slate-900 transition hover:text-slate-700"
              to={`/projects/${project.id}`}
            >
              View Project →
            </Link>
          )}
          <div className="ml-auto flex gap-3 text-xs font-medium text-slate-500">
            {isPreview ? (
              <span>GitHub</span>
            ) : (
              project.links?.github && (
                <a
                  className="transition hover:text-slate-900"
                  href={project.links.github}
                >
                  GitHub
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
