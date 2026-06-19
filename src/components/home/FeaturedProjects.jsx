import projects from "../../data/projects";
import ProjectCard from "../projects/ProjectCard";
import { Link } from "react-router-dom";
import SectionTitle from "../layout/SectionTitle";

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl scroll-mt-24 mt-4 px-6 py-8 md:mt-8 md:scroll-mt-28 md:py-10"
    >
      <div className="mb-8 flex items-center justify-between">
        <SectionTitle
          eyebrow="Featured Work"
          title="Showcased Projects"
          description="A few projects that demonstrate different aspects of my development process, from frontend interfaces to plugins and RESTful APIs."
        />
        <Link
          className="inline-flex w-fit items-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition duration-200 hover:border-teal-300 hover:shadow-sm"
          to="/projects"
        >
          View all projects →
        </Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
