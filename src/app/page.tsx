import { Suspense } from "react";
import { connection } from "next/server";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WorkSection } from "@/components/WorkSection";
import { SkillsSection } from "@/components/SkillsSection";
import { PersonalSection } from "@/components/PersonalSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { loadWorkCarousels } from "@/lib/contents";

async function WorkLoader() {
  await connection();
  const initialWork = await loadWorkCarousels();
  return <WorkSection initialData={initialWork} />;
}

function WorkFallback() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-y border-light-outline-variant bg-light-surface-container-low py-10 md:py-16"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 md:gap-12 md:px-8">
        <div className="flex flex-col gap-2 md:gap-3">
          <span className="font-mono text-mono-md text-light-primary">
            SELECTED ARCHIVE
          </span>
          <h2
            id="work-heading"
            className="font-display text-display-lg-mobile text-light-on-surface md:text-display-lg"
          >
            Selected Work
          </h2>
        </div>
        <div className="h-72 animate-pulse rounded-lg border border-light-outline-variant bg-light-surface" />
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-light-surface">
      <Header />
      <main id="top" className="flex-1">
        <Hero />
        <Suspense fallback={<WorkFallback />}>
          <WorkLoader />
        </Suspense>
        <SkillsSection />
        <PersonalSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
