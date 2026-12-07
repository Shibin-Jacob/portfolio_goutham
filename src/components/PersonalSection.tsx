import { PERSONAL_GOALS } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function PersonalSection() {
  return (
    <section
      id="personal"
      aria-labelledby="personal-heading"
      className="border-y border-light-outline-variant bg-light-surface-container-low py-10 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:items-stretch md:gap-12">
          <Reveal className="flex flex-col gap-4 md:col-span-5 md:gap-6">
            <span className="font-mono text-mono-md text-light-primary">
              PERSONAL STORY
            </span>
            <h2
              id="personal-heading"
              className="font-display text-display-lg-mobile text-light-on-surface text-balance md:text-display-lg"
            >
              Goals &amp; Direction
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty md:text-body-lg">
              I got into design by figuring out how to make information look good
              and read effortlessly. Working with Elyst AI gave me hands-on
              experience with real social media deadlines, brand consistency,
              and day-to-day content workflows. I love designing carousels most
              because every slide has to earn the next swipe—balancing layout,
              type, and pacing. Lately, I&apos;ve been spending my spare time
              experimenting with motion graphics on mobile, seeing how static
              layouts feel once they start moving.
            </p>
            <div className="rounded-md bg-light-primary-container p-6 text-light-on-primary-container transition-transform duration-carousel-slide ease-carousel-slide hover:-translate-y-0.5">
              <p className="font-title text-title-md">
                &ldquo;Good design isn&apos;t just about looking nice—it&apos;s
                about making the message click the moment someone sees
                it.&rdquo;
              </p>
              <p className="mt-3 font-mono text-mono-md">
                — Goutham Krishna A K
              </p>
            </div>
          </Reveal>

          <div className="flex flex-col gap-3 md:col-span-7 md:justify-end md:gap-4">
            {PERSONAL_GOALS.map((goal, idx) => (
              <Reveal key={goal.title} delayMs={idx * 90}>
                <article className="flex flex-col gap-2 rounded-md border border-light-outline-variant bg-light-surface p-5 transition-all duration-carousel-slide ease-carousel-slide hover:-translate-y-0.5 hover:border-light-primary md:p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-lg text-light-primary">
                      {goal.label}
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      {goal.timeframe}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-light-on-surface md:font-body md:text-headline-md">
                    {goal.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {goal.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
