"use client";

import { useState, type FormEvent } from "react";

const CONTACT_EMAIL = "goutham@gmail.com";
const DISCIPLINES = ["Graphic Design & Carousels", "Motion Graphics"];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [selectedDisciplines, setSelectedDisciplines] = useState<string[]>([
    "Graphic Design & Carousels",
  ]);
  const [submitted, setSubmitted] = useState(false);

  const toggleDiscipline = (discipline: string) => {
    setSelectedDisciplines((prev) =>
      prev.includes(discipline)
        ? prev.filter((item) => item !== discipline)
        : [...prev, discipline]
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const disciplinesText =
      selectedDisciplines.length > 0
        ? selectedDisciplines.join(", ")
        : "General Inquiry";

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim()} — ${disciplinesText}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nDiscipline: ${disciplinesText}\n\nProject Brief:\n${brief.trim()}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 md:gap-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="font-label text-label-lg text-light-on-surface">
            Your Name
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary-container"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-label text-label-lg text-light-on-surface">
            Email Address
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your.email@example.com"
            className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary-container"
          />
        </label>
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-label text-label-lg text-light-on-surface">
          Discipline Needed
        </span>
        <div className="flex flex-wrap gap-2">
          {DISCIPLINES.map((discipline) => {
            const pressed = selectedDisciplines.includes(discipline);
            return (
              <button
                key={discipline}
                type="button"
                aria-pressed={pressed}
                onClick={() => toggleDiscipline(discipline)}
                className={
                  pressed
                    ? "cursor-pointer rounded-full bg-light-primary px-4 py-2 font-label text-label-lg text-light-on-primary transition-all duration-state-change active:scale-95"
                    : "cursor-pointer rounded-full border border-light-outline-variant bg-light-surface px-4 py-2 font-label text-label-lg text-light-on-surface transition-all duration-state-change hover:border-light-primary active:scale-95"
                }
              >
                {discipline}
              </button>
            );
          })}
        </div>
      </div>

      <label className="flex flex-col gap-2">
        <span className="font-label text-label-lg text-light-on-surface">
          Project Brief
        </span>
        <textarea
          rows={4}
          required
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder="Tell me a bit about what you're working on, your timeline, and what you need..."
          className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary-container"
        />
      </label>

      <div className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
        {submitted && (
          <p className="font-body text-body-md text-light-primary" role="status">
            Opening your mail app to send the brief to Goutham.
          </p>
        )}
        <button
          type="submit"
          className="ml-auto inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 text-light-on-primary transition-all duration-state-change hover:bg-light-secondary active:scale-98 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary sm:w-auto"
        >
          <span className="font-label text-label-lg">Send Project Brief</span>
        </button>
      </div>
    </form>
  );
}
