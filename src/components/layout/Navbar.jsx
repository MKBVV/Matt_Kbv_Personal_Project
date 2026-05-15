import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          className="text-sm font-semibold tracking-[0.2em] text-slate-950 uppercase"
          to="/"
        >
          My Portfolio
        </Link>
        <div className="flex items-center gap-6 text-sm text-slate-600">
          <a className="transition hover:text-slate-950" href="#about">
            About
          </a>
          <a className="transition hover:text-slate-950" href="#skills">
            Skills
          </a>
          <a className="transition hover:text-slate-950" href="#projects">
            Projects
          </a>
          <a className="transition hover:text-slate-950" href="#contact">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
