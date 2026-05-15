import profilePic from "../profilePic.jpg";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import FeaturedProjects from "../components/home/FeaturedProjects";

export default function Home() {
  const skills = [
    {
      title: "Frontend",
      tags: ["React", "TypeScript", "Tailwind CSS", "Next.js"],
    },
    {
      title: "Backend",
      tags: ["Node.js", "Express", "PostgreSQL", "REST APIs"],
    },
    {
      title: "Workflow",
      tags: ["Git", "Figma", "Testing", "Vite"],
    },
  ];

  const aboutPoints = [
    "I build clean, usable digital experiences with a strong focus on structure, spacing, and clarity.",
    "I enjoy turning ideas into polished products that feel intentional from the first interaction to the last.",
    "My work usually blends frontend detail, practical problem solving, and a calm visual style.",
  ];

  const contactLinks = [
    { label: "GitHub", href: "#", description: "Source code and experiments" },
    { label: "LinkedIn", href: "#", description: "Professional profile" },
    { label: "Resume", href: "#", description: "Download the latest PDF" },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(27,185,179,0.12),transparent_34%),linear-gradient(180deg,#ffffff_0%,#f7fbfc_48%,#f6f9fb_100%)] text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 pb-16 pt-10 md:pb-24 md:pt-16">
        <section
          id="about"
          className="relative overflow-hidden rounded-4xl border border-slate-200/80 bg-white/90 px-6 py-14 shadow-[0_20px_60px_rgba(15,23,42,0.06)] backdrop-blur sm:px-10 md:py-20 lg:px-16"
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div className="relative mb-6">
              <div className="absolute inset-0 -z-10 rounded-full bg-teal-300/20 blur-2xl" />
              <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-lg md:h-32 md:w-32">
                <img
                  alt="Matt KBV profile"
                  className="h-full w-full object-cover object-center"
                  src={profilePic}
                />
              </div>
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-600">
              Portfolio Template
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
              Matt KBV
            </h1>
            <p className="mt-3 text-base font-medium text-slate-600 md:text-lg">
              Full Stack Developer
            </p>
            <div className="mt-6 max-w-2xl space-y-3 text-sm leading-7 text-slate-600 md:text-[15px]">
              {aboutPoints.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                className="inline-flex rounded-full bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-500"
                href="#projects"
              >
                View projects
              </a>
              <a
                className="inline-flex rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                href="#contact"
              >
                Contact
              </a>
            </div>
          </div>
        </section>

        <section
          id="skills"
          className="mt-8 scroll-mt-24 rounded-4xl border border-slate-200/70 bg-white/90 px-6 py-14 shadow-[0_18px_50px_rgba(15,23,42,0.05)] md:mt-10 md:scroll-mt-28 md:px-8 md:py-20"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-600">
            Capabilities
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
            Skills and Technologies.
          </h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {skills.map((skill) => (
              <div
                key={skill.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 shadow-sm"
              >
                <p className="text-sm font-semibold text-slate-800">
                  {skill.title}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <FeaturedProjects />

        <section
          id="contact"
          className="scroll-mt-24 rounded-4xl border border-slate-200/70 bg-white px-6 py-14 shadow-[0_18px_50px_rgba(15,23,42,0.04)] md:scroll-mt-28 md:px-8 md:py-20"
        >
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Contact
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Interested in working together? Let&apos;s have a conversation.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <form className="grid gap-4">
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Name
                <input
                  className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:bg-white"
                  placeholder="Your name"
                  type="text"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Email
                <input
                  className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:bg-white"
                  placeholder="you@example.com"
                  type="email"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Message
                <textarea
                  className="min-h-36 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:bg-white"
                  placeholder="Tell me about your project"
                />
              </label>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  className="rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-500"
                  type="button"
                >
                  Send Message
                </button>
                <a
                  className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
                  href="#"
                >
                  View Resume
                </a>
              </div>
            </form>

            <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                Quick Links
              </p>
              <div className="mt-4 space-y-3">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 transition hover:border-teal-300 hover:shadow-sm"
                    href={link.href}
                  >
                    <span>
                      <span className="block text-sm font-semibold text-slate-900">
                        {link.label}
                      </span>
                      <span className="text-xs text-slate-500">
                        {link.description}
                      </span>
                    </span>
                    <span className="text-slate-400">↗</span>
                  </a>
                ))}
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
