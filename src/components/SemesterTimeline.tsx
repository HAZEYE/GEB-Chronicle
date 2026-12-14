"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  FlaskConical,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  computeJourneyStats,
  gebJourney,
  type SemesterEntry,
} from "@/data/gebJourney";
import { KineticHeading } from "@/components/KineticText";
import { bioAudio } from "@/components/BioAudioEngine";

type YearTab = "all" | 1 | 2 | 3 | 4;

const yearTabs: { value: YearTab; label: string; sub: string }[] = [
  { value: 1, label: "Year 01", sub: "Sem 1–2 · Foundations" },
  { value: 2, label: "Year 02", sub: "Sem 3–4 · Molecular" },
  { value: 3, label: "Year 03", sub: "Sem 5–6 · Recombinant" },
  { value: 4, label: "Year 04", sub: "Sem 7–8 · Thesis" },
  { value: "all", label: "All 8 Semesters", sub: "Full 4-Yr Map" },
];

function StatusBadge({ status }: { status: SemesterEntry["status"] }) {
  if (status === "completed") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
        <CheckCircle2 className="h-3 w-3 text-emerald-600" />
        Completed
      </span>
    );
  }
  if (status === "in-progress") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600 bg-emerald-700 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
        <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emerald-200" />
        Active Now
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-900/15 bg-emerald-50/50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-800/65">
      <Clock className="h-3 w-3" />
      Upcoming Blueprint
    </span>
  );
}

export function SemesterTimeline() {
  const [selectedYear, setSelectedYear] = useState<YearTab>(1);
  const stats = computeJourneyStats();

  const visibleSemesters =
    selectedYear === "all"
      ? gebJourney.semesters
      : gebJourney.semesters.filter((s) => s.year === selectedYear);

  return (
    <section id="journey" className="relative scroll-mt-20 py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">
              01 / 4-Year Undergrad Chronicle
            </p>
            <KineticHeading
              text="Eight semesters from first smear to thesis defense."
              className="mt-3 font-display text-3xl font-bold tracking-tight text-emerald-950 sm:text-5xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-emerald-950/75 sm:text-base">
              Updated at the end of every semester at{" "}
              <span className="font-medium text-emerald-800">{gebJourney.profile.university}</span>.
              Switch across all 4 years to inspect coursework, wet-lab hours, equipment unlocked,
              and honest bench reflections.
            </p>
          </div>

          {/* Auto-computed 4-Year Sequencer Progress Widget */}
          <div className="w-full max-w-sm rounded-2xl border border-emerald-900/12 bg-white/88 p-5 shadow-[0_16px_44px_-18px_rgba(6,95,70,0.16)] backdrop-blur-xl">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="font-semibold uppercase tracking-widest text-emerald-700">
                B.Sc. (Hons.) Progress
              </span>
              <span className="font-semibold text-emerald-950">
                {stats.percentComplete}% Sequenced
              </span>
            </div>

            <div className="mt-3 grid grid-cols-8 gap-1.5">
              {gebJourney.semesters.map((sem) => (
                <button
                  key={sem.number}
                  type="button"
                  onClick={() => {
                    setSelectedYear(sem.year);
                    bioAudio.playTick(540 + sem.number * 40);
                  }}
                  title={`${sem.label}: ${sem.title}`}
                  data-cursor={`S0${sem.number}`}
                  className={`h-2.5 rounded-full transition-all ${
                    sem.status === "completed"
                      ? "bg-emerald-600"
                      : sem.status === "in-progress"
                      ? "animate-pulse bg-green-500 ring-2 ring-emerald-200"
                      : "bg-emerald-900/12 hover:bg-emerald-400/50"
                  }`}
                />
              ))}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-emerald-900/10 pt-3 font-mono text-xs">
              <div>
                <div className="font-bold text-emerald-950">
                  {stats.completedCredits}
                  <span className="font-normal text-emerald-800/50">
                    /{stats.totalProgramCredits}
                  </span>
                </div>
                <div className="text-[10px] text-emerald-900/55">Credits</div>
              </div>
              <div>
                <div className="font-bold text-emerald-700">{stats.totalLabHours}h</div>
                <div className="text-[10px] text-emerald-900/55">Wet-Lab</div>
              </div>
              <div>
                <div className="font-bold text-green-700">
                  {stats.completedCount}/{stats.totalSemesters}
                </div>
                <div className="text-[10px] text-emerald-900/55">Semesters</div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Year Selector with Spring Forest-Green Pill */}
        <div className="mt-10 flex flex-wrap gap-2 rounded-2xl border border-emerald-900/12 bg-white/85 p-2 shadow-sm backdrop-blur-xl">
          {yearTabs.map((tab) => {
            const active = selectedYear === tab.value;
            return (
              <button
                key={String(tab.value)}
                type="button"
                onClick={() => {
                  setSelectedYear(tab.value);
                  bioAudio.playTick(620);
                }}
                data-cursor="SELECT"
                className={`relative min-w-[130px] flex-1 rounded-xl px-4 py-2.5 text-left transition-colors ${
                  active
                    ? "text-white"
                    : "text-emerald-950/75 hover:bg-emerald-50 hover:text-emerald-950"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeYearPill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-800 to-emerald-600 shadow-[0_10px_24px_-10px_rgba(6,95,70,0.6)]"
                  />
                )}
                <span
                  className={`relative z-10 block font-display text-sm font-semibold ${
                    active ? "text-white" : "text-emerald-950"
                  }`}
                >
                  {tab.label}
                </span>
                <span
                  className={`relative z-10 block font-mono text-[10px] ${
                    active ? "text-white/90" : "text-emerald-900/60"
                  }`}
                >
                  {tab.sub}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Semester Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={String(selectedYear)}
            initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid gap-6 md:grid-cols-2"
          >
            {visibleSemesters.map((sem) => (
              <article
                key={sem.number}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 shadow-[0_18px_50px_-24px_rgba(6,95,70,0.18)] backdrop-blur-xl transition-all duration-300 sm:p-7 ${
                  sem.status === "in-progress"
                    ? "border-emerald-500/50 bg-white/95 ring-1 ring-emerald-500/20"
                    : sem.status === "completed"
                    ? "border-emerald-900/12 bg-white/90 hover:border-emerald-500/40"
                    : "border-emerald-900/10 bg-white/75 hover:border-emerald-400/35"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-xs font-bold text-emerald-900">
                        {sem.label}
                      </span>
                      <span className="font-mono text-[11px] text-emerald-900/60">{sem.term}</span>
                    </div>
                    <StatusBadge status={sem.status} />
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-emerald-950 sm:text-2xl">
                    {sem.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-950/75">{sem.summary}</p>

                  {/* Mini metrics bar */}
                  <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-emerald-900/10 bg-emerald-50/60 p-3 font-mono text-xs">
                    <div>
                      <div className="font-bold text-emerald-950">{sem.credits} cr</div>
                      <div className="text-[10px] text-emerald-900/55">Course Load</div>
                    </div>
                    <div>
                      <div className="font-bold text-emerald-700">
                        {sem.labHours > 0 ? `${sem.labHours} hrs` : "TBD"}
                      </div>
                      <div className="text-[10px] text-emerald-900/55">Lab Bench</div>
                    </div>
                    <div>
                      <div className="font-bold text-green-700">{sem.gpa ?? "Planned"}</div>
                      <div className="text-[10px] text-emerald-900/55">SGPA</div>
                    </div>
                  </div>

                  {/* Courses */}
                  <div className="mt-5">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-800/70">
                      <BookOpen className="h-3.5 w-3.5 text-emerald-600" />
                      DIU GEB Courses
                    </div>
                    <div className="mt-2.5 grid gap-1.5">
                      {sem.courses.map((course) => (
                        <div
                          key={course.code}
                          className="flex items-center justify-between gap-2 rounded-lg border border-emerald-900/[0.07] bg-[#f8fcfa] px-3 py-1.5 text-xs"
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            <span className="shrink-0 font-mono text-[11px] font-semibold text-emerald-700">
                              {course.code}
                            </span>
                            <span className="truncate text-emerald-950">{course.title}</span>
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            {course.hasLab && (
                              <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-emerald-800">
                                LAB
                              </span>
                            )}
                            <span className="font-mono text-[10px] text-emerald-900/50">
                              {course.credits}c
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Lab Highlights */}
                  <div className="mt-5">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-800/70">
                      <FlaskConical className="h-3.5 w-3.5 text-emerald-600" />
                      Lab Milestones
                    </div>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-emerald-950/80">
                      {sem.labHighlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer: Reflection + Equipment Unlocked */}
                <div className="mt-6 space-y-4 border-t border-emerald-900/10 pt-4">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/75 p-3.5 text-xs leading-relaxed text-emerald-950/85">
                    <span className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
                      <Sparkles className="h-3 w-3 text-emerald-600" />
                      Semester Bench Note
                    </span>
                    &ldquo;{sem.reflection}&rdquo;
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-900/55">
                      <Wrench className="h-3 w-3" />
                      Equipment Unlocked
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {sem.equipmentUnlocked.map((eq) => (
                        <span
                          key={eq}
                          className="rounded-md border border-emerald-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-800"
                        >
                          {eq}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* End-of-semester update reminder strip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-white/88 px-5 py-4 text-xs text-emerald-950/80 shadow-sm backdrop-blur-md">
          <div className="flex items-center gap-3">
            <CalendarCheck2 className="h-4 w-4 shrink-0 text-emerald-700" />
            <span>
              <strong className="text-emerald-950">End-of-Semester Update Workflow:</strong> Edit{" "}
              <code className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-emerald-900">
                src/data/gebJourney.ts
              </code>{" "}
              to flip a semester to{" "}
              <code className="font-mono font-semibold text-emerald-700">&quot;completed&quot;</code>
              , add your GPA, new lab logs, and instruments — every progress bar &amp; your Lab CV
              updates automatically.
            </span>
          </div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
            {gebJourney.profile.lastUpdated}
          </span>
        </div>
      </div>
    </section>
  );
}
