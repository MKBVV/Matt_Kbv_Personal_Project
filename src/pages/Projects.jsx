import { Link } from "react-router-dom";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import ProjectCard from "../components/projects/ProjectCard";
import projects from "../data/projects";

export default function Projects() {
  const projectCards = projects;
  const projectHighlights = [
    [
      "Frontend Development",
      "Building responsive, accessible, and user-focused interfaces using React, Tailwind CSS, JavaScript, and modern web technologies.",
    ],
    [
      "Full-Stack Projects",
      "Experience developing complete web applications, integrating APIs, databases, authentication, and dynamic user experiences.",
    ],
    [
      "UX/UI Design",
      "Applying design principles, prototyping, and a user-focused approach to create intuitive and user-friendly digital experiences.",
    ],
    [
      "Expanding Archive",
      "Constantly exploring new technologies, improving development workflows, and expanding my technical skill set through personal and academic projects.",
    ],
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(27,185,179,0.1),transparent_32%),linear-gradient(180deg,#ffffff_0%,#f7fbfc_48%,#f6f9fb_100%)] text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <section className="rounded-4xl border border-slate-200/70 bg-white/90 px-6 py-10 shadow-[0_18px_50px_rgba(15,23,42,0.05)] md:px-8 md:py-12 xl:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-600">
              Projects
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl lg:text-5xl">
              A view of the previous work I’ve built.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
              This collection highlights a range of projects I've developed
              throughout my studies and personal development journey. Each
              project demonstrates different aspects of my technical abilities,
              from frontend development and UI design to full-stack
              applications, APIs, and developer tools.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {projectHighlights.map(([title, text]) => (
              <div
                key={title}
                className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-teal-200 hover:bg-white"
              >
                <div className="mb-4 h-2 w-12 rounded-full bg-teal-500/70 transition group-hover:w-16" />
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                  {title}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-600 md:text-[0.95rem]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="grid gap-6 xl:grid-cols-3">
            {projectCards.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        <section className="rounded-4xl border border-slate-200/70 bg-white px-6 py-8 shadow-[0_18px_50px_rgba(15,23,42,0.04)] md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-600">
                Let's Connect
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl text-slate-950">
                Interested in working together?
              </h2>
            </div>
            <Link
              className="inline-flex w-fit rounded-full bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-500"
              to={{ pathname: "/", hash: "#contact" }}
            >
              Get in touch
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
