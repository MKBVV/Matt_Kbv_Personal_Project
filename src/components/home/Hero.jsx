import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-12 pt-14 md:pb-16 md:pt-20">
      <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="grid gap-10 px-6 py-8 md:px-8 md:py-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-10 lg:py-12">
          <div className="max-w-3xl space-y-7">
            <div className="flex flex-wrap items-center gap-3">
              <p className="inline-flex rounded-full border border-gray-300 bg-gray-50 px-4 py-2 text-sm font-semibold tracking-wide text-gray-700 uppercase shadow-none">
                Code Portfolio
              </p>
            </div>

            <div className="space-y-5">
              <h1 className="max-w-2xl text-5xl font-bold tracking-tight text-black md:text-6xl">
                Modern projects and clear case studies.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-gray-600 md:text-lg">
                A focused portfolio showcasing selected work with detailed case
                studies and the process behind each build.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                className="rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:bg-gray-800"
                to="/projects"
              >
                View projects
              </Link>
              <a
                className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-black transition duration-200 hover:border-gray-400 hover:bg-gray-50"
                href="#resume"
              >
                Resume
              </a>
              <a
                className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-black transition duration-200 hover:border-gray-400 hover:bg-gray-50"
                href="#contact"
              >
                Contact
              </a>
            </div>
          </div>

          <aside className="hidden overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-sm md:block">
            <div className="space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Tech Stack
              </p>
              <div className="grid gap-3 text-sm text-gray-700">
                <div className="rounded-lg border border-gray-200 bg-white p-3 transition duration-200 hover:border-gray-300 hover:bg-gray-50">
                  <p className="font-semibold text-black">Frontend</p>
                  <p className="text-xs text-gray-600">React, Tailwind CSS</p>
                </div>
                <div className="rounded-lg border border-gray-200 bg-white p-3 transition duration-200 hover:border-gray-300 hover:bg-gray-50">
                  <p className="font-semibold text-black">Backend</p>
                  <p className="text-xs text-gray-600">Node.js, Laravel</p>
                </div>
                <div className="rounded-lg border border-gray-200 bg-white p-3 transition duration-200 hover:border-gray-300 hover:bg-gray-50">
                  <p className="font-semibold text-black">Tools</p>
                  <p className="text-xs text-gray-600">Git, Vite, Figma</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
