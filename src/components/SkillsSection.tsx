import { SKILL_CARDS } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-16"
    >
      <div className="flex flex-col gap-6 md:gap-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-8">
            <div className="flex flex-col gap-2 md:gap-3">
              <span className="font-mono text-mono-md text-light-primary">
                SKILLS &amp; CAPABILITIES
              </span>
              <h2
                id="skills-heading"
                className="font-display text-display-lg-mobile text-light-on-surface md:text-display-lg"
              >
                Skills &amp; Craft
              </h2>
            </div>
            <p className="hidden max-w-md font-body text-body-lg text-light-on-surface-variant text-pretty md:block">
              The two sides of my work—designing clear, structured graphics and
              bringing type and shapes to life in motion.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-6">
          {SKILL_CARDS.map((card, idx) => (
            <Reveal key={card.title} delayMs={idx * 90} className="h-full">
              <article className="flex h-full flex-col justify-between gap-4 rounded-md border border-light-outline-variant bg-light-surface-container-low p-5 transition-all duration-carousel-slide ease-carousel-slide hover:-translate-y-1 hover:border-light-primary md:gap-6 md:p-6">
                <div className="flex flex-col gap-4">
                  <header className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-light-primary-container text-light-on-primary-container">
                      <span className="material-symbols-outlined text-title-md">
                        {card.icon}
                      </span>
                    </span>
                    <div>
                      <h3 className="font-title text-title-md text-light-on-surface">
                        {card.title}
                      </h3>
                      <p className="font-mono text-mono-md text-light-on-surface-variant">
                        {card.subtitle}
                      </p>
                    </div>
                  </header>
                  <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
                    {card.capabilities.map((cap) => (
                      <li key={cap}>{cap}</li>
                    ))}
                  </ul>
                </div>
                {card.tools.length > 0 && (
                  <div className="flex flex-wrap gap-2 border-t border-light-outline-variant pt-2">
                    {card.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full bg-light-surface px-3 py-1 font-label text-label-sm text-light-on-surface"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
