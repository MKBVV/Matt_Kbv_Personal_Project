export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
        <p>Matt KBV portfolio template.</p>
        <div className="flex flex-wrap gap-4">
          <a className="transition hover:text-slate-950" href="#about">
            About
          </a>
          <a className="transition hover:text-slate-950" href="#projects">
            Projects
          </a>
          <a className="transition hover:text-slate-950" href="#contact">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
