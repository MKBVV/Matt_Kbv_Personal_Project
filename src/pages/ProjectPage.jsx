import { useParams, Link } from "react-router-dom";
import projects from "../data/projects";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ProjectCarousel from "../components/projects/ProjectCarousel";

export default function ProjectPage() {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    return (
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center px-6 text-slate-900">
        <h1 className="text-3xl font-semibold text-slate-950">
          Project not found
        </h1>
        <Link className="mt-4 text-slate-600 hover:text-slate-950" to="/">
          Return home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(27,185,179,0.1),transparent_32%),linear-gradient(180deg,#ffffff_0%,#f7fbfc_48%,#f6f9fb_100%)] text-slate-900">
      <Navbar />
      <div className="mx-auto max-w-5xl px-6 py-16">
        <Link
          className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
          to="/projects"
        >
          ← Back to projects
        </Link>

        <section className="mt-6 rounded-4xl border border-slate-200/70 bg-white/90 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)] md:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-600">
                Project Detail
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                {project.title}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                  {project.role}
                </span>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                  {project.year}
                </span>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                  {project.stack.length} tools
                </span>
              </div>
            </div>

            <ProjectCarousel
              slides={
                project.gallery?.length
                  ? project.gallery
                  : project.image
                    ? [
                        {
                          src: project.image,
                          alt: project.imageAlt ?? project.title,
                          position: project.imagePosition ?? "center",
                          label: "Hero view",
                          caption: project.title,
                        },
                      ]
                    : []
              }
              title={project.title}
            />
          </div>
        </section>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.75fr]">
          <article className="rounded-4xl border border-slate-200/70 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.04)]">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-600">
              Overview
            </p>
            <div className="mt-5 space-y-4 text-sm leading-7 text-slate-700">
              <p>{project.summary}</p>
              <p>{project.impact}</p>
              <p>{project.challenge}</p>
              <p>{project.outcome}</p>
            </div>
          </article>

          <aside className="rounded-4xl border border-slate-200/70 bg-slate-50 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.04)]">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-600">
              Project details
            </p>
            <div className="mt-5 space-y-4 text-sm leading-7 text-slate-700">
              <div>
                <p className="font-semibold text-slate-950">Role</p>
                <p>{project.role}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-950">Year</p>
                <p>{project.year}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-950">Focus</p>
                <p>{project.summary}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-950">Stack</p>
                <p>{project.stack.join(", ")}</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="pt-2 flex gap-3">
                {project.links?.github && (
                  <a
                    className="inline-flex rounded-full bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-500"
                    href={project.links.github}
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  );
}
