import { Link } from "react-router-dom";
import profilePic from "../../profilePic.jpg";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/75 backdrop-blur-xl">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-3">
          <Link className="flex items-center gap-3" to="/">
            <img
              src={profilePic}
              alt="profile"
              className="h-10 w-10 rounded-full object-cover"
            />
          </Link>
          <span className="hidden text-sm font-semibold tracking-[0.15em] uppercase text-slate-900 sm:inline-block">
            MATTHEW DENT
          </span>
        </div>

        <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white p-1 text-sm text-slate-600">
            <a
              className="rounded-full px-4 py-2 transition hover:bg-slate-50 hover:text-slate-900"
              href="/#about"
            >
              About
            </a>
            <a
              className="rounded-full px-4 py-2 transition hover:bg-slate-50 hover:text-slate-900"
              href="/#skills"
            >
              Skills
            </a>
            <a
              className="rounded-full px-4 py-2 transition hover:bg-slate-50 hover:text-slate-900"
              href="/#projects"
            >
              Projects
            </a>
            <a
              className="rounded-full px-4 py-2 transition hover:bg-slate-50 hover:text-slate-900"
              href="/#contact"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-4">
          <Link
            className="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 md:inline-block"
            to="/projects"
          >
            View projects
          </Link>
          <a
            className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
            href="/#contact"
          >
            Contact Me
          </a>
        </div>
      </nav>
    </header>
  );
}
