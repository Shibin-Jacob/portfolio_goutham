import { HERO_PORTRAIT_URL } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-16"
    >
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-12">
        <div className="flex flex-col gap-6 md:col-span-7">
          <div
            style={{ animationDelay: "0ms" }}
            className="animate-hero-up inline-flex w-fit items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-low px-3.5 py-1.5 md:px-4 md:py-2"
          >
            <span
              className="h-2 w-2 animate-pulse rounded-full bg-light-primary-container"
              aria-hidden="true"
            />
            <span className="font-mono text-mono-md text-light-on-surface">
              Kozhikode, Kerala • Open to Work
            </span>
          </div>

          <h1
            style={{ animationDelay: "70ms" }}
            className="animate-hero-up font-display text-display-xl-mobile text-light-on-surface text-balance md:text-display-xl"
          >
            Goutham
            <br className="hidden md:inline" />{" "}
            <span className="text-light-primary">Krishna A K</span>
          </h1>

          <p
            style={{ animationDelay: "140ms" }}
            className="animate-hero-up font-title text-title-md text-light-on-surface md:font-body md:text-headline-md"
          >
            Visual Designer &amp; Content Creator
          </p>

          {/* Mobile Portrait Frame (matches mobile layout order) */}
          <div className="rounded-xl bg-light-primary-container p-3 shadow-[0_20px_40px_-14px_rgba(255,107,0,0.45)] md:hidden">
            <div className="relative overflow-hidden rounded-lg bg-light-surface-container">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HERO_PORTRAIT_URL}
                alt="Portrait of Goutham Krishna A K"
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-light-primary-container/60 via-light-primary-container/15 to-transparent"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-2 text-light-on-primary-container">
              <span className="font-label text-label-sm">
                Visual Design // Content Creation
              </span>
            </div>
          </div>

          <p className="max-w-prose font-body text-body-md text-light-on-surface-variant text-pretty md:text-body-lg">
            I design clean, scroll-stopping social media carousels, posters, and
            motion experiments. Whether I&apos;m breaking down a big topic into
            swipeable slides or testing out kinetic type, I care about making
            ideas easy to read and hard to ignore.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-0 md:flex md:flex-wrap md:items-center md:gap-4 md:pt-2">
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary-container px-4 py-3 text-light-on-primary-container transition-transform duration-state-change ease-state-change hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary md:px-7 md:py-3.5"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                play_circle
              </span>
              <span className="font-label text-label-lg">
                <span className="md:hidden">Work Reels</span>
                <span className="hidden md:inline">Explore Work Reels</span>
              </span>
            </a>

            <a
              href="#personal"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface px-4 py-3 text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary md:px-7 md:py-3.5"
            >
              <span className="font-label text-label-lg">
                <span className="md:hidden">Goals</span>
                <span className="hidden md:inline">Goals &amp; Direction</span>
              </span>
            </a>
          </div>

          <div className="mt-2 hidden grid-cols-3 gap-6 border-t border-light-outline-variant pt-6 md:grid">
            <div>
              <p className="font-headline text-headline-lg text-light-primary tabular-nums">
                Carousels
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Social Media Design
              </p>
            </div>
            <div>
              <p className="font-headline text-headline-lg text-light-primary tabular-nums">
                Motion
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Kinetic Experiments
              </p>
            </div>
            <div>
              <p className="font-headline text-headline-lg text-light-primary tabular-nums">
                2
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Core Disciplines
              </p>
            </div>
          </div>
        </div>

        {/* Desktop Portrait Frame with Orange Backdrop */}
        <div
          style={{ animationDelay: "160ms" }}
          className="animate-hero-up hidden md:col-span-5 md:block"
        >
          <div className="relative rounded-xl bg-light-primary-container p-4 shadow-[0_24px_48px_-16px_rgba(255,107,0,0.45)] transition-transform duration-carousel-slide ease-carousel-slide hover:-translate-y-1">
            <div className="relative overflow-hidden rounded-lg bg-light-surface-container">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HERO_PORTRAIT_URL}
                alt="Portrait of Goutham Krishna A K, Visual Designer and Multimedia Content Creator"
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-light-primary-container/60 via-light-primary-container/15 to-transparent"
              />
            </div>
            <div className="mt-4 flex items-center justify-between px-2 text-light-on-primary-container">
              <span className="font-label text-label-lg">
                Visual Design // Content Creation
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
