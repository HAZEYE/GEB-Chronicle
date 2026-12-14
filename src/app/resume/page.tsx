import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Dna, Mail, MapPin } from "lucide-react";
import { gebChronicle } from "@/data/gebJourney";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const metadata: Metadata = {
  title: `Academic & Lab CV — ${gebChronicle.profile.name} (DIU GEB)`,
  description: `Real coursework and laboratory record — ${gebChronicle.profile.program} at ${gebChronicle.profile.university}.`,
};

export default function ResumePage() {
  const { profile, theoryCourses, labCourses, labWorkLogs, equipmentLearned } = gebChronicle;

  return (
    <div className="min-h-screen bg-[#f4fbf7] px-6 py-10 text-emerald-950 print:bg-white print:p-0">
      <div className="no-print mx-auto mb-8 flex max-w-4xl items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 font-mono text-xs font-medium text-emerald-900 shadow-sm transition-colors hover:border-emerald-500 hover:bg-emerald-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to {profile.siteTitle}
        </Link>
        <PrintResumeButton />
      </div>

      <main className="mx-auto max-w-4xl rounded-3xl border border-emerald-900/12 bg-white p-8 shadow-[0_24px_60px_-24px_rgba(6,95,70,0.16)] sm:p-12 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none">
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
                {profile.program} · ID: {profile.studentId} ({profile.batch}, {profile.currentTerm})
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
            </div>
          </div>
        </header>

        {/* Theory Classes */}
        <section className="mt-8">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            Theory Classes — Trimester 0{profile.currentSemester} ({profile.currentTerm})
          </h2>
          <div className="mt-4 space-y-3">
            {theoryCourses.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-emerald-900/10 bg-[#f8fcfa] p-3.5 print:bg-transparent"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-emerald-950">
                    {c.code} — {c.title}
                  </h3>
                  {c.instructor && (
                    <span className="font-mono text-[11px] text-emerald-800/70">
                      {c.instructor}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-emerald-950/75">
                  Topics: {c.topics.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Lab Courses */}
        <section className="mt-8 border-t border-emerald-900/12 pt-7">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            Lab Courses
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {labCourses.map((lab) => (
              <div
                key={lab.id}
                className="rounded-xl border border-emerald-900/10 bg-[#f8fcfa] p-3.5 print:bg-transparent"
              >
                <h3 className="font-display text-sm font-bold text-emerald-950">
                  {lab.code} — {lab.title}
                </h3>
                <ul className="mt-2 space-y-1 text-xs text-emerald-950/75">
                  {lab.completedLessons.map((l) => (
                    <li key={l.title}>• {l.title}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Lab Work & Experience */}
        <section className="mt-8 border-t border-emerald-900/12 pt-7">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            Hands-On Lab Work &amp; Experience
          </h2>
          <div className="mt-4 space-y-3.5">
            {labWorkLogs.map((log) => (
              <div key={log.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-emerald-950">
                    {log.code} — {log.title}
                  </h3>
                  <span className="font-mono text-[11px] text-emerald-800/70">{log.date}</span>
                </div>
                <p className="mt-1 text-xs text-emerald-950/75">{log.outcome}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Equipment Learned */}
        <section className="mt-8 border-t border-emerald-900/12 pt-7">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            Lab Equipment Learned
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {equipmentLearned.map((eq) => (
              <div
                key={eq.id}
                className="rounded-xl border border-emerald-900/10 bg-[#f8fcfa] p-3.5 print:bg-transparent"
              >
                <h3 className="font-display text-sm font-bold text-emerald-950">{eq.name}</h3>
                <p className="mt-1 text-xs text-emerald-950/70">{eq.purpose}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
