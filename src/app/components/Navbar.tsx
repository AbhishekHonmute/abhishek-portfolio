export default function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        
        {/* Logo */}
        <a
          href="#home"
          className="text-sm font-semibold tracking-wide text-white"
        >
          AH
        </a>

        {/* Navigation */}
        <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
          <a
            href="#experience"
            className="transition hover:text-white"
          >
            Experience
          </a>

          <a
            href="#projects"
            className="transition hover:text-white"
          >
            Projects
          </a>

          <a
            href="#skills"
            className="transition hover:text-white"
          >
            Skills
          </a>

          <a
            href="#contact"
            className="transition hover:text-white"
          >
            Contact
          </a>
        </div>

      </nav>
    </header>
  );
}