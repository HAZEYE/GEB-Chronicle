import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Dna, Mail, MapPin } from "lucide-react";
import { computeJourneyStats, gebJourney } from "@/data/gebJourney";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const metadata: Metadata = {
  title: `Lab CV — ${gebJourney.profile.name} (DIU GEB)`,
  description: `Academic & Wet-Lab Curriculum Vitae — ${gebJourney.profile.program} at ${gebJourney.profile.university}.`,
};

export default function ResumePage() {
  const { profile, semesters, equipment, experiments, competencies } = gebJourney;
  const stats = computeJourneyStats();

  const loggedSemesters = semesters.filter((s) => s.status !== "upcoming");

  return (
    <div className="min-h-screen bg-[#f4fbf7] px-6 py-10 text-emerald-950 print:bg-white print:p-0">
      <div className="no-print mx-auto mb-8 flex max-w-4xl items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 font-mono text-xs font-medium text-emerald-900 shadow-sm transition-colors hover:border-emerald-500 hover:bg-emerald-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to 3D Lab Chronicle
        </Link>
        <PrintResumeButton />
      </div>

      <main className="mx-auto max-w-4xl rounded-3xl border border-emerald-900/12 bg-white p-8 shadow-[0_24px_60px_-24px_rgba(6,95,70,0.16)] sm:p-12 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none">
        {/* Header */}
        <header className="border-b border-emerald-900/12 pb-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
                <Dna className="h-3.5 w-3.5" />
                {profile.university}
              </div>
              <h1 className="mt-1 font-display text-3xl font-bold text-emerald-950 sm:text-4xl">
                {profile.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-emerald-800">
                {profile.program} · {profile.faculty}
              </p>
            </div>

            <div className="space-y-1 font-mono text-xs text-emerald-900/70 sm:text-right">
              <div className="flex items-center gap-1.5 sm:justify-end">
                <MapPin className="h-3.5 w-3.5 text-emerald-700" />
                <span>{profile.campus}</span>
              </div>
              <div className="flex items-center gap-1.5 sm:justify-end">
                <Mail className="h-3.5 w-3.5 text-emerald-700" />
                <span>{profile.email}</span>
              </div>
              <div>
                Progress: {stats.completedCredits}/{stats.totalProgramCredits} Credits ·{" "}
                {stats.totalLabHours} Wet-Lab Hours
              </div>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-emerald-950/75">{profile.subheadline}</p>
        </header>

        {/* Wet-Lab Instrument Proficiencies */}
        <section className="mt-8">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            Hands-On Laboratory Equipment Mastered ({equipment.length})
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {equipment.map((eq) => (
              <div
                key={eq.id}
                className="rounded-xl border border-emerald-900/10 bg-[#f8fcfa] p-3.5 print:bg-transparent"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-emerald-950">{eq.name}</h3>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-800">
                    {eq.proficiency} · S0{eq.semesterLearned}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-emerald-950/70">{eq.purpose}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Wet-Lab Experiments */}
        <section className="mt-8 border-t border-emerald-900/12 pt-7">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            Executed Wet-Lab Protocols &amp; Assays
          </h2>
          <div className="mt-4 space-y-4">
            {experiments.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="font-display text-sm font-bold text-emerald-950">
                    {exp.code} — {exp.title}
                  </h3>
                  <span className="shrink-0 whitespace-nowrap font-mono text-[11px] text-emerald-800/70">
                    Semester 0{exp.semester} · {exp.category}
                  </span>
                </div>
                <p className="mt-1 text-xs text-emerald-950/75">
                  <strong className="text-emerald-950">Result:</strong> {exp.observedResult}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Academic Semesters Logged */}
        <section className="mt-8 border-t border-emerald-900/12 pt-7">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            Academic Progression (DIU GEB)
          </h2>
          <div className="mt-4 space-y-4">
            {loggedSemesters.map((sem) => (
              <div key={sem.number}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-emerald-950">
                    {sem.label}: {sem.title}
                  </h3>
                  <span className="font-mono text-[11px] font-medium text-emerald-800">
                    {sem.credits} cr · {sem.labHours} lab hrs · SGPA: {sem.gpa ?? "In Progress"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-emerald-950/70">
                  Courses: {sem.courses.map((c) => `${c.code} ${c.title}`).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Competencies */}
        <section className="mt-8 border-t border-emerald-900/12 pt-7">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            Technical &amp; Research Competencies
          </h2>
          <div className="mt-4 space-y-2.5">
            {competencies.map((comp) => (
              <div key={comp.category} className="text-xs">
                <span className="font-bold text-emerald-950">{comp.category}: </span>
                <span className="text-emerald-950/75">{comp.skills.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
