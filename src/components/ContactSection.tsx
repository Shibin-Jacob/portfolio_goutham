"use client";

import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/goutham-krishna-ak-a4aaa033b/",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/gouthhamm.qs/",
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-16"
    >
      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-12">
        <Reveal className="flex flex-col gap-4 md:col-span-5 md:gap-6">
          <span className="font-mono text-mono-md text-light-primary">
            GET IN TOUCH
          </span>
          <h2
            id="contact-heading"
            className="font-display text-display-lg-mobile text-light-on-surface text-balance md:text-display-lg"
          >
            Let&apos;s Connect
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty md:text-body-lg">
            Looking for Design Coordinator roles as well as freelance graphic
            design, Instagram carousels, and content projects.
          </p>

          <div className="flex flex-col gap-4 pt-2">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-light-surface-container text-light-primary">
                <span className="material-symbols-outlined text-title-md">
                  location_on
                </span>
              </span>
              <div>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  Location
                </p>
                <p className="font-title text-title-md text-light-on-surface">
                  Kozhikode, Kerala, India
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {SOCIAL_LINKS.map((platform) => (
              <a
                key={platform.label}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-light-outline-variant bg-light-surface px-4 py-2 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary"
              >
                {platform.label}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal
          delayMs={100}
          className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-5 md:col-span-7 md:p-8"
        >
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
