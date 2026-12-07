const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#personal", label: "Personal" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface">
      {/* Desktop Header */}
      <div className="mx-auto hidden max-w-7xl items-center justify-between px-8 py-4 md:flex">
        <a
          href="#top"
          className="flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
        >
          <span
            className="h-3 w-3 rounded-full bg-light-primary-container"
            aria-hidden="true"
          />
          <span className="font-title text-title-md text-light-on-surface">
            Goutham Krishna A K
          </span>
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-light-on-surface-variant transition-colors duration-state-change hover:text-light-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 text-light-on-primary transition-colors duration-state-change ease-state-change hover:bg-light-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span className="font-label text-label-lg">Book a Project</span>
        </a>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden">
        <div className="flex items-center justify-between px-5 py-3.5">
          <a href="#top" className="flex items-center gap-2.5">
            <span
              className="h-2.5 w-2.5 rounded-full bg-light-primary-container"
              aria-hidden="true"
            />
            <span className="font-title text-title-md text-light-on-surface">
              Goutham Krishna A K
            </span>
          </a>
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-light-primary px-4 py-2 text-light-on-primary"
            >
              <span className="font-label text-label-sm">Book Now</span>
            </a>
          </div>
        </div>
        <nav
          aria-label="Mobile section navigation"
          className="flex items-center justify-between gap-2 border-t border-light-outline-variant bg-light-surface-container-low px-5 py-2.5"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-sm text-light-on-surface hover:text-light-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
