"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  ListChecks,
  Microscope,
  Sparkles,
  User,
  Wrench,
  X,
} from "lucide-react";
import {
  computeAcademicSummary,
  gebChronicle,
  type LabWorkLog,
  type LearnedEquipment,
} from "@/data/gebJourney";
import { KineticHeading } from "@/components/KineticText";
import { EquipmentSchematic } from "@/components/EquipmentSchematic";
import { EquipmentSimulator } from "@/components/EquipmentSimulator";
import { bioAudio } from "@/components/BioAudioEngine";

type BranchView = "transcript" | "theory" | "labs" | "lab-work";

export function SemesterBranchSection() {
  const summary = computeAcademicSummary();
  const [selectedSemNumber, setSelectedSemNumber] = useState<number>(
    summary.latestSemester?.number ?? 1
  );
  const [activeView, setActiveView] = useState<BranchView>("transcript");
  const [expandedTheoryId, setExpandedTheoryId] = useState<string | null>(null);
  const [selectedLog, setSelectedLog] = useState<LabWorkLog | null>(null);
  const [selectedEq, setSelectedEq] = useState<LearnedEquipment | null>(null);

  const semester =
    gebChronicle.semesters.find((s) => s.number === selectedSemNumber) ??
    gebChronicle.semesters[0];

  const allSemesterCourses = [
    ...semester.theoryCourses.map((c) => ({ ...c, kind: "Theory" as const })),
    ...semester.labCourses.map((c) => ({ ...c, kind: "Lab" as const })),
  ];

  useEffect(() => {
    if (!selectedLog && !selectedEq) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedLog(null);
        setSelectedEq(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedLog, selectedEq]);

  const subTabs: { id: BranchView; label: string; count: number }[] = [
    {
      id: "transcript",
      label: "Grades & SGPA",
      count: allSemesterCourses.length,
    },
    {
      id: "theory",
      label: "Theory Classes",
      count: semester.theoryCourses.length,
    },
    {
      id: "labs",
      label: "Lab Courses",
      count: semester.labCourses.length,
    },
    {
      id: "lab-work",
      label: "Lab Work & Equipment",
      count: semester.labWorkLogs.length + semester.equipmentLearned.length,
    },
  ];

  return (
    <section id="semesters" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Branch Header + Cumulative CGPA Card */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">
              01 / Semesters Branch
            </p>
            <KineticHeading
              text="Every semester, course GPA & SGPA in one branch."
              className="mt-2 font-display text-3xl font-bold tracking-tight text-emerald-950 sm:text-5xl"
            />
            <p className="mt-3 text-sm leading-relaxed text-emerald-950/70 sm:text-base">
              Pick any completed semester below to inspect its individual SGPA, every course&apos;s
              grade &amp; GPA, theory topics, lab courses, and hands-on lab work.
            </p>
          </div>

          {/* Live Cumulative CGPA Strip */}
          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-emerald-900/12 bg-white/90 px-5 py-3.5 shadow-[0_14px_38px_-20px_rgba(6,95,70,0.18)] backdrop-blur-xl">
            <div>
              <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-700">
                Cumulative CGPA
              </div>
              <div className="font-mono text-2xl font-bold text-emerald-950">
                {summary.cgpa}
                <span className="text-xs font-normal text-emerald-900/50"> / 4.00</span>
              </div>
            </div>
            <div className="h-9 w-px bg-emerald-900/12" />
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-900/55">
                Credits Earned
              </div>
              <div className="font-mono text-base font-bold text-emerald-800">
                {summary.gradedCredits} cr
              </div>
            </div>
            <div className="h-9 w-px bg-emerald-900/12" />
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-900/55">
                Logged
              </div>
              <div className="font-mono text-base font-bold text-emerald-900">
                {summary.semesterCount} / 12 Sem
              </div>
            </div>
          </div>
        </div>

        {/* Semester Branch Selector Bar (grows automatically as Sem 02, 03, ..., 12 are added) */}
        <div className="mt-9 flex flex-wrap items-center gap-2.5">
          {gebChronicle.semesters.map((sem) => {
            const active = sem.number === semester.number;
            return (
              <button
                key={sem.number}
                type="button"
                onClick={() => {
                  setSelectedSemNumber(sem.number);
                  setExpandedTheoryId(null);
                  bioAudio.playTick(600 + sem.number * 40);
                }}
                data-cursor={`SEM 0${sem.number}`}
                className={`group relative flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                  active
                    ? "border-emerald-800 bg-emerald-900 text-white shadow-[0_14px_30px_-14px_rgba(6,95,70,0.55)]"
                    : "border-emerald-900/12 bg-white/88 text-emerald-950 hover:border-emerald-500"
                }`}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 font-mono text-xs font-bold">
                  <GraduationCap
                    className={`h-4 w-4 ${active ? "text-emerald-200" : "text-emerald-700"}`}
                  />
                </div>
                <div>
                  <div className="font-display text-sm font-bold leading-tight">
                    {sem.label} · {sem.term}
                  </div>
                  <div
                    className={`mt-0.5 font-mono text-[11px] ${
                      active ? "text-emerald-200" : "text-emerald-800/70"
                    }`}
                  >
                    SGPA {sem.sgpa} · {sem.totalCredits} Credits
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Semester Container Card */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-emerald-900/12 bg-white/92 p-5 shadow-[0_24px_64px_-28px_rgba(6,95,70,0.2)] backdrop-blur-xl sm:p-8">
          {/* Semester Summary Header + Sub-View Switcher */}
          <div className="flex flex-col justify-between gap-5 border-b border-emerald-900/10 pb-6 lg:flex-row lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-semibold text-emerald-900">
                  {semester.label} ({semester.term} · {semester.termCode})
                </span>
                <span className="text-emerald-900/60">{semester.batch}</span>
              </div>
              <div className="mt-2 flex flex-wrap items-baseline gap-4">
                <h3 className="font-display text-2xl font-bold text-emerald-950">
                  Semester SGPA: <span className="text-emerald-700">{semester.sgpa}</span>
                  <span className="text-sm font-normal text-emerald-900/50"> / 4.00</span>
                </h3>
                <span className="font-mono text-xs text-emerald-900/65">
                  Total Credit: <strong className="text-emerald-950">{semester.totalCredits}</strong>
                </span>
              </div>
            </div>

            {/* Sub-Tabs inside the Semester Branch */}
            <div className="flex flex-wrap gap-1.5 rounded-2xl border border-emerald-900/10 bg-[#f4fbf7] p-1.5">
              {subTabs.map((tab) => {
                const active = activeView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveView(tab.id);
                      bioAudio.playTick(650);
                    }}
                    data-cursor="VIEW"
                    className="relative whitespace-nowrap rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition-colors"
                  >
                    {active && (
                      <motion.span
                        layoutId="semesterSubTab"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-emerald-800 shadow-sm"
                      />
                    )}
                    <span
                      className={`relative z-10 inline-flex items-center gap-1.5 ${
                        active ? "text-white" : "text-emerald-900/75 hover:text-emerald-950"
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                          active ? "bg-white/20 text-white" : "bg-emerald-900/10 text-emerald-800"
                        }`}
                      >
                        {tab.count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sub-View Content */}
          <AnimatePresence mode="wait">
            {/* 1. GRADES & SGPA TRANSCRIPT TABLE */}
            {activeView === "transcript" && (
              <motion.div
                key={`transcript-${semester.number}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="mt-6"
              >
                <div className="overflow-x-auto rounded-2xl border border-emerald-900/10">
                  <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-emerald-900/10 bg-emerald-50/80 font-mono text-[11px] uppercase tracking-wider text-emerald-900/75">
                        <th className="px-4 py-3">Code</th>
                        <th className="px-4 py-3">Course Title &amp; Teacher</th>
                        <th className="px-4 py-3">Type</th>
                        <th className="px-4 py-3 text-right">Credit</th>
                        <th className="px-4 py-3 text-center">Grade</th>
                        <th className="px-4 py-3 text-right">GPA</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-emerald-900/[0.07]">
                      {allSemesterCourses.map((course) => (
                        <tr
                          key={course.id}
                          className="transition-colors hover:bg-[#f6fbf8]"
                        >
                          <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-bold text-emerald-900">
                            {course.code}
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="font-display text-sm font-bold text-emerald-950">
                              {course.title}
                            </div>
                            <div className="mt-0.5 inline-flex items-center gap-1 font-mono text-[11px] text-emerald-800/75">
                              <User className="h-3 w-3 text-emerald-600" />
                              {course.instructor}
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5">
                            <span
                              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                                course.kind === "Lab"
                                  ? "bg-emerald-800 text-white"
                                  : "border border-emerald-200 bg-emerald-50 text-emerald-900"
                              }`}
                            >
                              {course.kind}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-right font-mono text-xs text-emerald-950">
                            {course.credits ?? "—"}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-center">
                            {course.grade ? (
                              <span className="inline-block min-w-[2.5rem] rounded-full bg-emerald-800 px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                                {course.grade}
                              </span>
                            ) : (
                              <span className="rounded-full border border-emerald-900/15 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] text-emerald-800/70">
                                Pending
                              </span>
                            )}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-right font-mono text-sm font-bold text-emerald-900">
                            {course.gradePoint ?? "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t-2 border-emerald-900/15 bg-emerald-950 text-white">
                        <td
                          colSpan={3}
                          className="px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-200"
                        >
                          <span className="inline-flex items-center gap-2">
                            <Award className="h-4 w-4 text-emerald-300" />
                            {semester.label} ({semester.term}) Official Result
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono text-xs font-bold">
                          {semester.totalCredits} cr
                        </td>
                        <td className="px-4 py-3.5 text-center font-mono text-[11px] text-emerald-300">
                          SGPA
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono text-base font-bold text-emerald-200">
                          {semester.sgpa}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </motion.div>
            )}

            {/* 2. THEORY CLASSES */}
            {activeView === "theory" && (
              <motion.div
                key={`theory-${semester.number}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="mt-6 grid items-start gap-5 md:grid-cols-2"
              >
                {semester.theoryCourses.map((course) => {
                  const isOpen = expandedTheoryId === course.id;
                  return (
                    <article
                      key={course.id}
                      className="rounded-2xl border border-emerald-900/12 bg-[#f8fcfa] p-5 transition-colors hover:border-emerald-500/45"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="rounded-lg border border-emerald-200 bg-white px-2.5 py-1 font-mono text-xs font-bold text-emerald-900">
                            {course.code}
                          </span>
                          {course.credits && (
                            <span className="font-mono text-[11px] text-emerald-900/60">
                              {course.credits} cr
                            </span>
                          )}
                        </div>
                        {course.grade ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-800 px-3 py-1 font-mono text-xs font-bold text-white">
                            <span>{course.grade}</span>
                            <span className="text-emerald-200">· {course.gradePoint}</span>
                          </span>
                        ) : (
                          <span className="rounded-full border border-emerald-900/15 bg-white px-3 py-1 font-mono text-[10px] text-emerald-800/70">
                            Grade Pending
                          </span>
                        )}
                      </div>

                      <h4 className="mt-3.5 font-display text-lg font-bold text-emerald-950">
                        {course.title}
                      </h4>

                      <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3 py-1 font-mono text-[11px] font-medium text-emerald-800">
                        <User className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Course Teacher: {course.instructor}</span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-emerald-950/75">
                        {course.summary}
                      </p>

                      <div className="mt-4 border-t border-emerald-900/10 pt-3.5">
                        <button
                          type="button"
                          onClick={() => {
                            setExpandedTheoryId(isOpen ? null : course.id);
                            bioAudio.playTick(600);
                          }}
                          data-cursor={isOpen ? "HIDE" : "TOPICS"}
                          className="flex w-full items-center justify-between font-mono text-xs font-semibold text-emerald-800 hover:text-emerald-950"
                        >
                          <span className="inline-flex items-center gap-2">
                            <BookOpen className="h-3.5 w-3.5 text-emerald-600" />
                            Studied Topics ({course.topics.length})
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <ul className="mt-3 space-y-1.5 rounded-xl border border-emerald-900/10 bg-white p-3.5">
                            {course.topics.map((topic) => (
                              <li
                                key={topic}
                                className="flex items-start gap-2 text-xs leading-relaxed text-emerald-950/85"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </article>
                  );
                })}
              </motion.div>
            )}

            {/* 3. LAB COURSES */}
            {activeView === "labs" && (
              <motion.div
                key={`labs-${semester.number}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="mt-6 grid gap-5 md:grid-cols-2"
              >
                {semester.labCourses.map((lab) => (
                  <article
                    key={lab.id}
                    className="flex flex-col justify-between rounded-2xl border border-emerald-900/12 bg-[#f8fcfa] p-5 transition-colors hover:border-emerald-500/45"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-800 px-2.5 py-1 font-mono text-xs font-bold text-white">
                            <FlaskConical className="h-3 w-3 text-emerald-200" />
                            {lab.code}
                          </span>
                          {lab.credits && (
                            <span className="font-mono text-[11px] text-emerald-900/60">
                              {lab.credits} cr
                            </span>
                          )}
                        </div>
                        {lab.grade && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-800 px-3 py-1 font-mono text-xs font-bold text-white">
                            <span>{lab.grade}</span>
                            <span className="text-emerald-200">· {lab.gradePoint}</span>
                          </span>
                        )}
                      </div>

                      <h4 className="mt-3.5 font-display text-xl font-bold text-emerald-950">
                        {lab.title}
                      </h4>

                      <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3 py-1 font-mono text-[11px] font-medium text-emerald-800">
                        <User className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Course Teacher: {lab.instructor}</span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-emerald-950/75">
                        {lab.summary}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-emerald-900/10 pt-4">
                      <div className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
                        Practical Lessons Covered
                      </div>
                      <div className="space-y-2">
                        {lab.completedLessons.map((lesson) => (
                          <div
                            key={lesson.title}
                            className="flex items-start justify-between gap-2 rounded-xl border border-emerald-900/10 bg-white px-3 py-2"
                          >
                            <div className="flex items-start gap-2 text-xs font-medium text-emerald-950">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                              <span>{lesson.title}</span>
                            </div>
                            {lesson.date && (
                              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-emerald-800/65">
                                <Calendar className="h-3 w-3" />
                                {lesson.date}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </motion.div>
            )}

            {/* 4. LAB WORK & EQUIPMENT LEARNED */}
            {activeView === "lab-work" && (
              <motion.div
                key={`labwork-${semester.number}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="mt-6 space-y-8"
              >
                <div>
                  <h4 className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
                    Hands-On Lab Work &amp; Experience ({semester.labWorkLogs.length})
                  </h4>
                  <div className="grid gap-4 md:grid-cols-3">
                    {semester.labWorkLogs.map((log) => (
                      <article
                        key={log.id}
                        onClick={() => {
                          setSelectedLog(log);
                          bioAudio.playTick(700);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedLog(log);
                          }
                        }}
                        tabIndex={0}
                        role="button"
                        data-cursor="READ LOG"
                        className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-emerald-900/12 bg-[#f8fcfa] p-5 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-white"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                            <span className="rounded-md border border-emerald-200 bg-white px-2 py-0.5 font-bold text-emerald-900">
                              {log.code}
                            </span>
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                              Details
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                          <h5 className="mt-3 font-display text-base font-bold text-emerald-950">
                            {log.title}
                          </h5>
                          <p className="mt-1 font-mono text-[11px] text-emerald-700">
                            {log.courseName} · {log.date}
                          </p>
                          <p className="mt-2.5 text-xs leading-relaxed text-emerald-950/75">
                            {log.objective}
                          </p>
                        </div>
                        <div className="mt-4 border-t border-emerald-900/10 pt-3">
                          <div className="flex items-start gap-2 text-xs text-emerald-950/80">
                            <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            <span>{log.takeaway}</span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
                    Lab Equipment Learned ({semester.equipmentLearned.length})
                  </h4>
                  <div className="grid gap-5 md:grid-cols-2">
                    {semester.equipmentLearned.map((eq) => (
                      <article
                        key={eq.id}
                        onClick={() => {
                          setSelectedEq(eq);
                          bioAudio.playTick(740);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedEq(eq);
                          }
                        }}
                        tabIndex={0}
                        role="button"
                        data-cursor="SIMULATE"
                        className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-emerald-900/12 bg-[#f8fcfa] p-4 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-white"
                      >
                        <div>
                          <EquipmentSchematic kind={eq.simulator} />
                          <div className="mt-4 flex items-center justify-between gap-2 font-mono text-[11px]">
                            <span className="rounded-full border border-emerald-200 bg-white px-2.5 py-0.5 font-semibold text-emerald-800">
                              {semester.label}
                            </span>
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-800">
                              Simulate &amp; Notes
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                          <h5 className="mt-2.5 font-display text-lg font-bold text-emerald-950">
                            {eq.name}
                          </h5>
                          <p className="font-mono text-[11px] text-emerald-900/55">{eq.model}</p>
                          <p className="mt-2 text-xs leading-relaxed text-emerald-950/75">
                            {eq.purpose}
                          </p>
                        </div>
                        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-emerald-900/10 pt-3">
                          {eq.specs.map((spec) => (
                            <div key={spec.label} className="rounded-lg bg-white p-2">
                              <div className="font-mono text-xs font-bold text-emerald-950">
                                {spec.value}
                              </div>
                              <div className="text-[10px] text-emerald-900/55">{spec.label}</div>
                            </div>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Portal Modal: Lab Work Sheet */}
      {selectedLog &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-emerald-950/55 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setSelectedLog(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lab-log-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-emerald-200 bg-white p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                aria-label="Close lab log"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-bold text-emerald-900">
                  {selectedLog.code}
                </span>
                <span className="text-emerald-900/60">{selectedLog.date}</span>
              </div>

              <h3
                id="lab-log-title"
                className="mt-3 font-display text-2xl font-bold text-emerald-950"
              >
                {selectedLog.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-emerald-700">{selectedLog.courseName}</p>
              <p className="mt-3 text-sm leading-relaxed text-emerald-950/80">
                {selectedLog.objective}
              </p>

              <div className="mt-5 rounded-2xl border border-emerald-900/10 bg-[#f6fbf8] p-4">
                <div className="text-xs text-emerald-950/85">
                  <strong className="text-emerald-950">Sample / Subject:</strong>{" "}
                  {selectedLog.sample}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {selectedLog.toolsUsed.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-emerald-200 bg-white px-2 py-0.5 font-mono text-[11px] text-emerald-900"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                  <ClipboardList className="h-3.5 w-3.5 text-emerald-600" />
                  What I Did
                </h4>
                <ol className="mt-3 space-y-2.5">
                  {selectedLog.steps.map((step, i) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-emerald-950/85">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-emerald-100 font-mono text-[10px] font-bold text-emerald-800">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 rounded-2xl border border-emerald-300 bg-emerald-50 p-4">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-900">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                  Outcome &amp; Takeaway
                </h4>
                <p className="mt-2 text-sm font-medium text-emerald-950">{selectedLog.outcome}</p>
                <p className="mt-1.5 text-xs text-emerald-900/80">{selectedLog.takeaway}</p>
              </div>
            </motion.div>
          </div>,
          document.body
        )}

      {/* Portal Modal: Equipment Simulator & Notes */}
      {selectedEq &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-emerald-950/55 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setSelectedEq(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="eq-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-emerald-200 bg-white p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedEq(null)}
                aria-label="Close equipment console"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-800">
                <Wrench className="h-3 w-3" />
                {semester.label} Instrument
              </span>

              <h3
                id="eq-modal-title"
                className="mt-3 font-display text-2xl font-bold text-emerald-950"
              >
                {selectedEq.name}
              </h3>
              <p className="font-mono text-xs text-emerald-900/60">{selectedEq.model}</p>

              <div className="mt-5">
                <EquipmentSimulator kind={selectedEq.simulator} />
              </div>

              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                  What I Learned
                </h4>
                <ul className="mt-3 space-y-2">
                  {selectedEq.whatILearned.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-emerald-950/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                  <ListChecks className="h-3.5 w-3.5 text-emerald-600" />
                  Operating Steps
                </h4>
                <ol className="mt-3 space-y-2">
                  {selectedEq.sopSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-emerald-950/85">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-emerald-100 font-mono text-[10px] font-bold text-emerald-800">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-900">
                  <AlertTriangle className="h-3.5 w-3.5 text-emerald-700" />
                  Safety &amp; Care
                </h4>
                <ul className="mt-2 space-y-1 text-xs text-emerald-950/85">
                  {selectedEq.safetyNotes.map((note) => (
                    <li key={note}>• {note}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-emerald-900/10 pt-4 font-mono text-[11px] text-emerald-900/60">
                <span className="inline-flex items-center gap-1.5">
                  <Microscope className="h-3.5 w-3.5 text-emerald-700" />
                  DIU GEB Lab Instrument
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedEq(null)}
                  className="rounded-full bg-emerald-800 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>,
          document.body
        )}
    </section>
  );
}
