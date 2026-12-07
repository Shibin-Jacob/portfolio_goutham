"use client";

import { useState, type FormEvent } from "react";

const DISCIPLINES = ["Graphic Design & Carousels", "Motion Graphics"];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [selectedDisciplines, setSelectedDisciplines] = useState<string[]>([
    "Graphic Design & Carousels",
  ]);
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  const toggleDiscipline = (discipline: string) => {
    setSelectedDisciplines((prev) =>
      prev.includes(discipline)
        ? prev.filter((item) => item !== discipline)
        : [...prev, discipline]
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ type: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          disciplines: selectedDisciplines,
          brief,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus({
          type: "error",
          message: data.error ?? "Something went wrong. Please try again.",
        });
        return;
      }

      setStatus({
        type: "success",
        message:
          data.message ??
          "Got it — thanks for reaching out! Goutham will get back to you soon.",
      });
      setName("");
      setEmail("");
      setBrief("");
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please try again.",
      });
    }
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
        {status.type === "success" && (
          <p className="font-body text-body-md text-light-primary" role="status">
            {status.message}
          </p>
        )}
        {status.type === "error" && (
          <p className="font-body text-body-md text-light-error" role="alert">
            {status.message}
          </p>
        )}
        <button
          type="submit"
          disabled={status.type === "submitting"}
          className="ml-auto inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 text-light-on-primary transition-all duration-state-change hover:bg-light-secondary active:scale-98 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary sm:w-auto"
        >
          <span className="font-label text-label-lg">
            {status.type === "submitting" ? "Sending..." : "Send Project Brief"}
          </span>
        </button>
      </div>
    </form>
  );
}
