const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#personal", label: "Personal" },
  { href: "#contact", label: "Contact" },
];

function BrandLogo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient
          id="header-solis-bg"
          x1="0"
          y1="0"
          x2="64"
          y2="64"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF6B00" />
          <stop offset="100%" stopColor="#A04100" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#header-solis-bg)" />
      <path
        d="M29.5 22.5C27.2 20.9 24.4 20 21.5 20C14.6 20 10 24.9 10 32C10 39.1 14.6 44 21.5 44C27.2 44 31.2 40.5 31.8 34.8H21.8V30.4H36.2V32.5C36.2 42 30.2 48.5 21.5 48.5C12.1 48.5 5.5 41.6 5.5 32C5.5 22.4 12.1 15.5 21.5 15.5C26 15.5 29.8 17 32.7 19.6L29.5 22.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M39.5 16.5H44.3V30.1L54.1 16.5H59.6L49.1 30.8L60 47.5H54.2L45.8 34.3L44.3 36.3V47.5H39.5V16.5Z"
        fill="#FFF1EB"
      />
      <circle cx="53.5" cy="11.5" r="3" fill="#FFF1EB" />
    </svg>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface">
      {/* Desktop Header */}
      <div className="mx-auto hidden max-w-7xl items-center justify-between px-8 py-4 md:flex">
        <a
          href="#top"
          className="flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
        >
          <BrandLogo size={30} />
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
            <BrandLogo size={26} />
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
