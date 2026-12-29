import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Dna, Mail, MapPin, Phone } from "lucide-react";
import { computeAcademicSummary, gebChronicle } from "@/data/gebJourney";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const metadata: Metadata = {
  title: `Curriculum Vitae — ${gebChronicle.profile.name} (DIU GEB)`,
  description: `Curriculum Vitae of ${gebChronicle.profile.name} — ${gebChronicle.profile.program} at ${gebChronicle.profile.university}.`,
};

export default function ResumePage() {
  const { profile, cv, semesters } = gebChronicle;
  const summary = computeAcademicSummary();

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
        {/* Header */}
        <header className="border-b border-emerald-900/15 pb-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
                <Dna className="h-3.5 w-3.5" />
                {profile.university} · ID {profile.studentId}
              </div>
              <h1 className="mt-1 font-display text-3xl font-bold text-emerald-950 sm:text-4xl">
                {profile.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-emerald-800">{cv.tagline}</p>
            </div>

            <div className="space-y-1 font-mono text-xs text-emerald-900/75 sm:text-right">
              <div className="flex items-center gap-1.5 sm:justify-end">
                <Phone className="h-3.5 w-3.5 text-emerald-700" />
                <span>{cv.phone}</span>
              </div>
              <div className="flex items-center gap-1.5 sm:justify-end">
                <Mail className="h-3.5 w-3.5 text-emerald-700" />
                <span>{cv.email}</span>
              </div>
              <div className="flex items-center gap-1.5 sm:justify-end">
                <MapPin className="h-3.5 w-3.5 text-emerald-700" />
                <span>
                  {cv.location} · {cv.nationality}
                </span>
              </div>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-emerald-950/80 sm:text-sm">
            {cv.professionalProfile}
          </p>
        </header>

        {/* Education */}
        <section className="mt-7">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            Education
          </h2>
          <div className="mt-3 space-y-3">
            {cv.education.map((edu) => (
              <div key={edu.degree} className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-display text-sm font-bold text-emerald-950">{edu.degree}</h3>
                  <p className="text-xs text-emerald-900/75">{edu.institution}</p>
                  {edu.details && (
                    <p className="mt-0.5 text-xs text-emerald-950/70">{edu.details}</p>
                  )}
                </div>
                <div className="text-right font-mono text-[11px]">
                  <div className="font-semibold text-emerald-900">{edu.period}</div>
                  <div className="font-bold text-emerald-700">{edu.result}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Work Experience */}
        <section className="mt-7 border-t border-emerald-900/12 pt-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            Work Experience
          </h2>
          <div className="mt-3 space-y-4">
            {cv.workExperience.map((job) => (
              <div key={`${job.organization}-${job.period}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-emerald-950">
                    {job.role} — <span className="text-emerald-700">{job.organization}</span>
                  </h3>
                  <span className="font-mono text-[11px] font-semibold text-emerald-800">
                    {job.period}
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-emerald-950/80">
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Leadership & Certified Projects */}
        <div className="mt-7 grid gap-6 border-t border-emerald-900/12 pt-6 sm:grid-cols-2">
          <section>
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
              Leadership &amp; Extracurricular
            </h2>
            <div className="mt-3 space-y-3">
              {cv.leadership.map((item) => (
                <div key={item.role}>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-emerald-950">
                      {item.role}
                    </h3>
                    <span className="font-mono text-[10px] text-emerald-700">{item.period}</span>
                  </div>
                  <p className="font-mono text-[11px] text-emerald-800">{item.organization}</p>
                  <p className="mt-1 text-xs text-emerald-950/75">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
              Certified Projects &amp; Innovations
            </h2>
            <div className="mt-3 space-y-3">
              {cv.certifiedProjects.map((proj) => (
                <div key={proj.title}>
                  <h3 className="font-display text-sm font-bold text-emerald-950">{proj.title}</h3>
                  <p className="mt-0.5 text-xs text-emerald-950/75">{proj.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Skills & Semester Academic Record */}
        <div className="mt-7 grid gap-6 border-t border-emerald-900/12 pt-6 sm:grid-cols-2">
          <section>
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
              Technical Skills &amp; Languages
            </h2>
            <p className="mt-2.5 text-xs text-emerald-950/80">
              <strong className="text-emerald-950">Technical:</strong>{" "}
              {cv.technicalSkills.map((s) => `${s.name} (${s.level})`).join(" · ")}
            </p>
            <p className="mt-1.5 text-xs text-emerald-950/80">
              <strong className="text-emerald-950">Additional:</strong> {cv.skillTags.join(", ")}
            </p>
            <p className="mt-1.5 text-xs text-emerald-950/80">
              <strong className="text-emerald-950">Languages:</strong>{" "}
              {cv.languages.map((l) => `${l.name} (${l.level})`).join(", ")}
            </p>
          </section>

          <section>
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
              DIU GEB Academic Record (CGPA: {summary.cgpa})
            </h2>
            <div className="mt-2.5 space-y-3">
              {semesters.map((sem) => (
                <div key={sem.number}>
                  <div className="flex items-baseline justify-between font-mono text-[11px] font-bold text-emerald-900">
                    <span>
                      {sem.label} ({sem.term})
                    </span>
                    <span>SGPA: {sem.sgpa}</span>
                  </div>
                  <ul className="mt-1 space-y-1 text-xs text-emerald-950/80">
                    {[...sem.theoryCourses, ...sem.labCourses].map((c) => (
                      <li key={c.id} className="flex items-baseline justify-between gap-2">
                        <span>
                          <strong className="font-mono text-emerald-900">{c.code}</strong>{" "}
                          {c.title}
                        </span>
                        {c.grade && (
                          <span className="shrink-0 whitespace-nowrap font-mono text-[11px] font-bold text-emerald-800">
                            {c.grade} ({c.gradePoint})
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
