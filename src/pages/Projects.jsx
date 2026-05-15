import { Link } from "react-router-dom";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import SectionTitle from "../components/layout/SectionTitle";
import ProjectCard from "../components/projects/ProjectCard";
import projects from "../data/projects";

export default function Projects() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(27,185,179,0.1),transparent_32%),linear-gradient(180deg,#ffffff_0%,#f7fbfc_48%,#f6f9fb_100%)] text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <section className="grid gap-8 rounded-4xl border border-slate-200/70 bg-white/90 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)] lg:grid-cols-[1fr_0.8fr] lg:items-end md:p-8">
          <SectionTitle
            eyebrow="Projects"
            title="A fuller view of the work I’ve built."
            description="Use this page as your project archive. It keeps featured work on the home page while leaving room for future additions, filters, or more detailed case studies."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              [
                "3 featured projects",
                "Ready to expand as you finish more work.",
              ],
              ["Case studies", "Each card can grow into a deeper breakdown."],
              [
                "Live links",
                "Add demos and GitHub links as they become available.",
              ],
              [
                "Progression",
                "Show older work and newer, more complex projects.",
              ],
            ].map(([title, text]) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition duration-200 hover:border-teal-200 hover:bg-white"
              >
                <p className="font-semibold text-slate-950">{title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="grid gap-6 xl:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        <section className="rounded-4xl border border-slate-200/70 bg-white px-6 py-8 shadow-[0_18px_50px_rgba(15,23,42,0.04)] md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-600">
                Next Step
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl text-slate-950">
                Add more projects as you build them.
              </h2>
            </div>
            <Link
              className="inline-flex w-fit rounded-full bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-500"
              to="/#contact"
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
