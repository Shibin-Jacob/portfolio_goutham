"use client";

import { useEffect, useState } from "react";
import type { DynamicCarouselConfig, DynamicProjectItem } from "@/lib/contents";

interface WorkCarouselProps {
  config: DynamicCarouselConfig;
  version: number;
}

interface ProjectCardProps {
  item: DynamicProjectItem;
  version: number;
  onOpen: (item: DynamicProjectItem, slideIdx: number) => void;
}

function ProjectCard({ item, version, onOpen }: ProjectCardProps) {
  const [innerIndex, setInnerIndex] = useState(0);
  const totalSlides = item.slides.length;
  const safeInnerIndex = Math.min(innerIndex, Math.max(0, totalSlides - 1));
  const hasInnerCarousel = totalSlides > 1;

  const handleInnerPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setInnerIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleInnerNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setInnerIndex((prev) => (prev + 1) % totalSlides);
  };

  return (
    <article
      onClick={() => onOpen(item, safeInnerIndex)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(item, safeInnerIndex);
        }
      }}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-md border border-light-outline-variant bg-light-surface-container-lowest transition-all duration-300 ease-out hover:-translate-y-1 hover:border-light-primary hover:shadow-[0_14px_30px_-14px_rgba(160,65,0,0.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-light-surface-container">
        <div
          style={{ transform: `translateX(-${safeInnerIndex * 100}%)` }}
          className="flex h-full w-full transition-transform duration-300 ease-out"
        >
          {item.slides.map((slide, sIdx) => {
            const mediaSrc = `${slide.mediaUrl}?v=${version}`;
            return (
              <div
                key={`${item.id}-slide-${slide.pageNo}-${sIdx}`}
                className="h-full w-full shrink-0"
              >
                {slide.mediaType === "video" ? (
                  <video
                    src={mediaSrc}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={mediaSrc}
                    alt={slide.alt}
                    className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                )}
              </div>
            );
          })}
        </div>

        {hasInnerCarousel && (
          <>
            <button
              type="button"
              onClick={handleInnerPrev}
              aria-label={`Previous slide in ${item.title}`}
              className="absolute left-2.5 top-1/2 z-10 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-light-outline-variant bg-light-surface/90 text-light-on-surface shadow-sm backdrop-blur-xs transition-all duration-state-change hover:border-light-primary hover:bg-light-primary hover:text-light-on-primary active:scale-95"
            >
              <span className="material-symbols-outlined text-title-md">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              onClick={handleInnerNext}
              aria-label={`Next slide in ${item.title}`}
              className="absolute right-2.5 top-1/2 z-10 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-light-outline-variant bg-light-surface/90 text-light-on-surface shadow-sm backdrop-blur-xs transition-all duration-state-change hover:border-light-primary hover:bg-light-primary hover:text-light-on-primary active:scale-95"
            >
              <span className="material-symbols-outlined text-title-md">
                chevron_right
              </span>
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-3 left-3 z-10 flex items-center gap-1.5 rounded-full bg-light-surface/90 px-2.5 py-1.5 backdrop-blur-xs"
            >
              {item.slides.map((slide, sIdx) => {
                const active = sIdx === safeInnerIndex;
                return (
                  <button
                    key={`${item.id}-dot-${slide.pageNo}-${sIdx}`}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setInnerIndex(sIdx);
                    }}
                    aria-label={`Go to slide ${sIdx + 1}`}
                    aria-current={active ? "true" : "false"}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-state-change ${
                      active
                        ? "w-4 bg-light-primary"
                        : "w-1.5 bg-light-outline-variant hover:bg-light-outline"
                    }`}
                  />
                );
              })}
              <span className="ml-1 font-mono text-[11px] font-medium text-light-on-surface-variant tabular-nums">
                {safeInnerIndex + 1}/{totalSlides}
              </span>
            </div>
          </>
        )}

        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-light-surface/95 px-3 py-1 font-mono text-mono-md text-light-on-surface tabular-nums backdrop-blur-xs">
          {item.badge}
        </span>
      </div>

      <div className="flex flex-col gap-1.5 p-4 md:gap-2 md:p-5">
        <div className="flex items-center justify-between">
          <span className="font-label text-label-sm text-light-primary">
            {item.categoryLabel}
          </span>
          <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
            {item.year}
          </span>
        </div>
        <h4 className="font-title text-title-md text-light-on-surface transition-colors duration-state-change group-hover:text-light-primary">
          {item.title}
        </h4>
        <p className="font-body text-body-md text-light-on-surface-variant">
          {item.description}
        </p>
      </div>
    </article>
  );
}

export function WorkCarousel({ config, version }: WorkCarouselProps) {
  const [index, setIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);
  const [modalState, setModalState] = useState<{
    item: DynamicProjectItem;
    slideIndex: number;
  } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!modalState) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalState(null);
      } else if (
        e.key === "ArrowLeft" &&
        modalState.item.slides.length > 1
      ) {
        setModalState((prev) =>
          prev
            ? {
                ...prev,
                slideIndex:
                  (prev.slideIndex - 1 + prev.item.slides.length) %
                  prev.item.slides.length,
              }
            : null
        );
      } else if (
        e.key === "ArrowRight" &&
        modalState.item.slides.length > 1
      ) {
        setModalState((prev) =>
          prev
            ? {
                ...prev,
                slideIndex: (prev.slideIndex + 1) % prev.item.slides.length,
              }
            : null
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalState]);

  const visibleCount = isDesktop ? 2 : 1;
  const totalPositions = Math.max(1, config.items.length - visibleCount + 1);
  const safeIndex = Math.min(index, totalPositions - 1);

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + totalPositions) % totalPositions);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % totalPositions);
  };

  const formatNum = (n: number) => String(n).padStart(2, "0");
  const stepPercent = 100 / visibleCount;

  const activeSlide =
    modalState?.item.slides[modalState.slideIndex] ??
    modalState?.item.slides[0];

  return (
    <>
      <section
        aria-label={`${config.title} Carousel`}
        aria-roledescription="carousel"
        className="flex flex-col gap-4 rounded-lg border border-light-outline-variant bg-light-surface p-4 md:gap-6 md:p-8"
      >
        <div className="flex items-center justify-between gap-2 md:gap-4">
          <div className="flex items-center gap-3">
            <span className="hidden h-10 w-10 items-center justify-center rounded-full bg-light-surface-container text-light-primary md:flex">
              <span className="material-symbols-outlined text-title-md">
                {config.icon}
              </span>
            </span>
            <div>
              <h3 className="font-title text-title-md text-light-on-surface md:font-body md:text-headline-md">
                {config.title}
              </h3>
              <p className="hidden font-body text-body-md text-light-on-surface-variant md:block">
                {config.subtitle}
              </p>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              disabled={totalPositions <= 1}
              aria-label={`Previous ${config.title} slide`}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface transition-all duration-state-change ease-state-change hover:border-light-primary hover:bg-light-surface-container-low active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 md:h-11 md:w-11"
            >
              <span className="material-symbols-outlined text-label-lg md:text-title-md">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={totalPositions <= 1}
              aria-label={`Next ${config.title} slide`}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-light-primary text-light-on-primary transition-all duration-state-change ease-state-change hover:bg-light-secondary active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 md:h-11 md:w-11"
            >
              <span className="material-symbols-outlined text-label-lg md:text-title-md">
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        {config.items.length === 0 ? (
          <div className="flex min-h-[220px] items-center justify-center rounded-md border border-dashed border-light-outline-variant bg-light-surface-container-low p-8 text-center">
            <p className="font-body text-body-md text-light-on-surface-variant">
              No projects in this category yet. Add entries to{" "}
              <code className="font-mono text-mono-md text-light-primary">
                contents/meta.json
              </code>
              .
            </p>
          </div>
        ) : (
          <div className="overflow-hidden">
            <div
              aria-live="polite"
              style={{
                transform: `translateX(-${safeIndex * stepPercent}%)`,
              }}
              className="flex transition-transform duration-300 ease-out"
            >
              {config.items.map((item) => (
                <div
                  key={item.id}
                  className="w-full shrink-0 px-0 md:w-1/2 md:px-3"
                >
                  <ProjectCard
                    item={item}
                    version={version}
                    onOpen={(clickedItem, slideIndex) =>
                      setModalState({ item: clickedItem, slideIndex })
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <div
          role="group"
          aria-label={`${config.title} slide controls`}
          className="relative z-10 flex items-center justify-between"
        >
          <div className="flex items-center gap-1.5 md:gap-2">
            {Array.from({ length: totalPositions }).map((_, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  aria-current={active ? "true" : "false"}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-300 ease-out ${
                    active
                      ? "w-6 bg-light-primary md:w-8"
                      : "w-2 bg-light-outline-variant hover:bg-light-outline"
                  }`}
                />
              );
            })}
          </div>
          <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
            {formatNum(safeIndex + 1)} / {formatNum(totalPositions)}
          </span>
        </div>
      </section>

      {modalState && activeSlide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalState.item.title}
          onClick={() => setModalState(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-hero-up flex w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface shadow-2xl"
          >
            <div className="relative aspect-video w-full bg-light-surface-container">
              {activeSlide.mediaType === "video" ? (
                <video
                  src={`${activeSlide.mediaUrl}?v=${version}`}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={`${activeSlide.mediaUrl}?v=${version}`}
                  alt={activeSlide.alt}
                  className="h-full w-full object-contain"
                />
              )}

              {modalState.item.slides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setModalState((prev) =>
                        prev
                          ? {
                              ...prev,
                              slideIndex:
                                (prev.slideIndex -
                                  1 +
                                  prev.item.slides.length) %
                                prev.item.slides.length,
                            }
                          : null
                      )
                    }
                    aria-label="Previous slide"
                    className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-light-surface/95 text-light-on-surface transition-colors hover:bg-light-primary hover:text-light-on-primary"
                  >
                    <span className="material-symbols-outlined text-title-md">
                      chevron_left
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setModalState((prev) =>
                        prev
                          ? {
                              ...prev,
                              slideIndex:
                                (prev.slideIndex + 1) % prev.item.slides.length,
                            }
                          : null
                      )
                    }
                    aria-label="Next slide"
                    className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-light-surface/95 text-light-on-surface transition-colors hover:bg-light-primary hover:text-light-on-primary"
                  >
                    <span className="material-symbols-outlined text-title-md">
                      chevron_right
                    </span>
                  </button>
                  <span className="absolute bottom-3 left-3 rounded-full bg-light-surface/95 px-3 py-1 font-mono text-mono-md text-light-on-surface tabular-nums">
                    Slide {modalState.slideIndex + 1} /{" "}
                    {modalState.item.slides.length}
                  </span>
                </>
              )}

              <button
                type="button"
                onClick={() => setModalState(null)}
                aria-label="Close project preview"
                className="absolute right-3 top-3 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-light-surface/95 text-light-on-surface transition-colors hover:bg-light-primary hover:text-light-on-primary"
              >
                <span className="material-symbols-outlined text-title-md">
                  close
                </span>
              </button>
            </div>
            <div className="flex flex-col gap-2 p-6">
              <div className="flex items-center justify-between gap-4">
                <span className="font-label text-label-sm text-light-primary">
                  {modalState.item.categoryLabel} • {modalState.item.badge}
                </span>
                <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                  {modalState.item.year}
                </span>
              </div>
              <h3 className="font-body text-headline-md text-light-on-surface">
                {modalState.item.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {modalState.item.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
