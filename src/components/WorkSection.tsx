"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { DynamicCarouselConfig, WorkPayload } from "@/lib/contents";
import { Reveal } from "./Reveal";
import { WorkCarousel } from "./WorkCarousel";

interface WorkSectionProps {
  initialData: WorkPayload;
}

export function WorkSection({ initialData }: WorkSectionProps) {
  const [carousels, setCarousels] = useState<DynamicCarouselConfig[]>(
    initialData.carousels
  );
  const [version, setVersion] = useState<number>(initialData.version);
  const versionRef = useRef<number>(initialData.version);

  const refreshWork = useCallback(async () => {
    try {
      const res = await fetch("/api/work", { cache: "no-store" });
      if (!res.ok) return;
      const next: WorkPayload = await res.json();
      if (next.version !== versionRef.current) {
        versionRef.current = next.version;
        setVersion(next.version);
        setCarousels(next.carousels);
      }
    } catch {
      // Ignore transient network errors while polling
    }
  }, []);

  useEffect(() => {
    const initialTimer = setTimeout(() => {
      void refreshWork();
    }, 0);

    const intervalId = setInterval(() => {
      void refreshWork();
    }, 3000);
    window.addEventListener("focus", refreshWork);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalId);
      window.removeEventListener("focus", refreshWork);
    };
  }, [refreshWork]);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-y border-light-outline-variant bg-light-surface-container-low py-10 md:py-16"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 md:gap-12 md:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-8">
            <div className="flex flex-col gap-2 md:gap-3">
              <span className="font-mono text-mono-md text-light-primary">
                SELECTED WORK
              </span>
              <h2
                id="work-heading"
                className="font-display text-display-lg-mobile text-light-on-surface md:text-display-lg"
              >
                Selected Work
              </h2>
            </div>
            <p className="hidden max-w-md font-body text-body-lg text-light-on-surface-variant text-pretty md:block">
              A mix of Instagram carousels, poster design, and motion
              studies—including social content I created with Elyst AI.
            </p>
          </div>
        </Reveal>

        {carousels.map((carousel, idx) => (
          <Reveal key={carousel.id} delayMs={idx * 80}>
            <WorkCarousel config={carousel} version={version} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
