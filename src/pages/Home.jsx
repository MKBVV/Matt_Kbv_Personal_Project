import profilePic from "../profilePic.jpg";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import FeaturedProjects from "../components/home/FeaturedProjects";
import { socialLinks } from "../config/links";

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      return;
    }

    const targetId = location.hash.slice(1);
    const targetElement = document.getElementById(targetId);

    if (!targetElement) {
      return;
    }

    let firstFrame = 0;
    let secondFrame = 0;

    firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        targetElement.scrollIntoView({ block: "start", behavior: "auto" });
      });
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, [location.hash]);

  const skills = [
    {
      title: "Frontend",
      tags: [
        "React",
        "JavaScript",
        "Tailwind CSS",
        "BootStrap",
        "HTML5",
        "CSS3",
        "SCSS",
        "Vite",
        "TypeScript",
      ],
    },
    {
      title: "Backend",
      tags: [
        "Node.js",
        "Express",
        "Laravel",
        "PHP",
        "REST APIs",
        "Firebase",
        "Render",
        "C#",
      ],
    },
    {
      title: "Design & Workflow",
      tags: ["Git", "Figma", "GitHub", "Testing", "Miro"],
    },
  ];

  const aboutPoints = [
    "Creative Computing graduate with an interest in frontend development, user experience, and web applications.",
    "Experienced in React, Tailwind CSS, Laravel and API integration, with projects ranging from full-stack applications to developer tools.",
    "I enjoy learning new technologies, creating intuitive user interfaces, and developing applications that enhance experiences for both end users and developers.",
  ];

  const contactLinks = [
    {
      label: "Email",
      href: "mailto:mattdent3@hotmail.com",
      description: "mattdent3@hotmail.com",
    },
    {
      label: "LinkedIn",
      href: socialLinks.linkedin,
      description: "View LinkedIn",
    },
    {
      label: "Resume",
      href: socialLinks.resume,
      description: "View Resume",
    },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(27,185,179,0.12),transparent_34%),linear-gradient(180deg,#ffffff_0%,#f7fbfc_48%,#f6f9fb_100%)] text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-6xl flex flex-col gap-20 px-6 pb-20 pt-12 md:gap-24 md:pb-28 md:pt-20">
        <section
          id="about"
          className="relative overflow-hidden rounded-4xl border border-slate-200/80 bg-white/90 px-6 py-14 shadow-[0_20px_60px_rgba(15,23,42,0.06)] backdrop-blur sm:px-10 md:py-20 lg:px-16"
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div className="relative mb-6">
              <div className="absolute inset-0 -z-10 rounded-full bg-teal-300/20 blur-2xl" />
              <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-lg md:h-32 md:w-32">
                <img
                  alt="Matthew Dent profile"
                  className="h-full w-full object-cover object-center"
                  src={profilePic}
                />
              </div>
            </div>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
              Matthew Dent
            </h1>
            <p className="mt-3 text-base font-medium text-slate-600 md:text-lg">
              Frontend Developer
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
                Contact Me
              </a>
            </div>
          </div>
        </section>

        <section
          id="skills"
          className="mt-8 scroll-mt-24 rounded-4xl border border-slate-200/70 bg-white/90 px-6 py-14 shadow-[0_18px_50px_rgba(15,23,42,0.05)] md:mt-10 md:scroll-mt-28 md:px-8 md:py-20"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-600">
            Technical Skills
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
              Reach out directly by email, or find me on LinkedIn and preview my
              experience via my resume pdf.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-4xl rounded-3xl border border-slate-200/70 bg-slate-50 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.04)] md:p-8">
            <div className="grid gap-4 md:grid-cols-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-sm"
                  href={link.href}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                    {link.label}
                  </p>
                  <p className="mt-3 text-base font-semibold text-slate-950">
                    {link.description}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600 group-hover:text-slate-700">
                    {link.label === "Email"
                      ? "Feel free to reach out regarding opportunities, collaborations, or project enquiries. I'll do my best to respond promptly."
                      : link.label === "LinkedIn"
                        ? "Connect with me professionally for contacting, explore my experience, follow my latest projects and career updates."
                        : "Download my latest resume to view my education, technical skills, projects, and professional experience."}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
