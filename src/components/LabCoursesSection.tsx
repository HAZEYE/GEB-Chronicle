"use client";

import { motion } from "framer-motion";
import { Calendar, CheckCircle2, FlaskConical, User } from "lucide-react";
import { gebChronicle } from "@/data/gebJourney";
import { KineticHeading } from "@/components/KineticText";

export function LabCoursesSection() {
  return (
    <section id="labs" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">
              02 / Lab Courses
            </p>
            <KineticHeading
              text="Dedicated practical lab courses."
              className="mt-2 font-display text-3xl font-bold tracking-tight text-emerald-950 sm:text-5xl"
            />
            <p className="mt-3 text-sm leading-relaxed text-emerald-950/70 sm:text-base">
              My active laboratory courses in{" "}
              <span className="font-semibold text-emerald-900">
                Semester 01 ({gebChronicle.profile.currentTerm})
              </span>{" "}
              and the lessons covered in each practical class.
            </p>
          </div>

          <span className="w-fit rounded-full border border-emerald-200 bg-white/90 px-4 py-1.5 font-mono text-xs font-semibold text-emerald-800 shadow-sm">
            {gebChronicle.labCourses.length} Lab Courses · Semester 01
          </span>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {gebChronicle.labCourses.map((lab, idx) => (
            <motion.article
              key={lab.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-3xl border border-emerald-900/12 bg-white/92 p-6 shadow-[0_18px_48px_-22px_rgba(6,95,70,0.16)] backdrop-blur-xl transition-all hover:border-emerald-500/50 sm:p-7"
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
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-800">
                      Paired with {lab.pairedTheoryCode}
                    </span>
                  </div>

                  {lab.grade && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/30 bg-emerald-800 px-3 py-1 font-mono text-xs font-bold text-white shadow-sm">
                      <span>{lab.grade}</span>
                      <span className="text-emerald-200">· {lab.gradePoint}</span>
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-emerald-950">
                  {lab.title}
                </h3>
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/75 px-3 py-1 font-mono text-[11px] font-medium text-emerald-800">
                  <User className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Course Teacher: {lab.instructor}</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-emerald-950/75">{lab.summary}</p>
              </div>

              <div className="mt-6 border-t border-emerald-900/10 pt-5">
                <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                  Practical Lessons Covered
                </div>
                <div className="space-y-2.5">
                  {lab.completedLessons.map((lesson) => (
                    <div
                      key={lesson.title}
                      className="flex items-start justify-between gap-3 rounded-xl border border-emerald-900/10 bg-[#f6fbf8] px-3.5 py-2.5"
                    >
                      <div className="flex items-start gap-2.5 text-xs font-medium text-emerald-950">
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
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
