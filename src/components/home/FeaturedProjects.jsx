import projects from "../../data/projects";
import ProjectCard from "../projects/ProjectCard";
import { Link } from "react-router-dom";

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-24 px-0 py-14 md:scroll-mt-28 md:py-20"
    >
      <div className="mb-10 flex flex-col gap-4 px-6 md:mb-12 md:flex-row md:items-end md:justify-between md:gap-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-600">
            Featured Work
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
            Selected projects showcasing my work.
          </h2>
          <p className="text-base leading-7 text-slate-600">
            A few projects that highlight different aspects of my development
            process, from frontend interfaces to backend systems.
          </p>
        </div>
        <Link
          className="inline-flex w-fit items-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition duration-200 hover:border-teal-300 hover:shadow-sm"
          to="/projects"
        >
          View all projects →
        </Link>
      </div>
      <div className="grid gap-6 px-6 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
