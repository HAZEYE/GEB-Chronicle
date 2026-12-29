"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, ChevronDown, User } from "lucide-react";
import { gebChronicle } from "@/data/gebJourney";
import { KineticHeading } from "@/components/KineticText";
import { bioAudio } from "@/components/BioAudioEngine";

export function TheoryClassesSection() {
  const [expandedId, setExpandedId] = useState<string | null>(
    gebChronicle.theoryCourses[0]?.id ?? null
  );

  return (
    <section id="theory" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">
              01 / Theory Classes
            </p>
            <KineticHeading
              text="Dedicated theory coursework."
              className="mt-2 font-display text-3xl font-bold tracking-tight text-emerald-950 sm:text-5xl"
            />
            <p className="mt-3 text-sm leading-relaxed text-emerald-950/70 sm:text-base">
              Enrolled lecture courses for{" "}
              <span className="font-semibold text-emerald-900">
                Semester 01 ({gebChronicle.profile.currentTerm} · {gebChronicle.profile.batch})
              </span>
              . Click any course to inspect the chapters studied so far.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="w-fit rounded-full border border-emerald-700 bg-emerald-800 px-4 py-1.5 font-mono text-xs font-semibold text-white shadow-sm">
              Fall 2026 SGPA: {gebChronicle.profile.latestSgpa} / 4.00
            </span>
            <span className="w-fit rounded-full border border-emerald-200 bg-white/90 px-4 py-1.5 font-mono text-xs font-semibold text-emerald-800 shadow-sm">
              {gebChronicle.theoryCourses.length} Theory Courses
            </span>
          </div>
        </div>

        <div className="mt-10 grid items-start gap-5 md:grid-cols-2">
          {gebChronicle.theoryCourses.map((course, idx) => {
            const isOpen = expandedId === course.id;
            return (
              <motion.article
                key={course.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: (idx % 2) * 0.07 }}
                className="flex flex-col justify-between rounded-3xl border border-emerald-900/12 bg-white/90 p-6 shadow-[0_16px_44px_-22px_rgba(6,95,70,0.16)] backdrop-blur-xl transition-all hover:border-emerald-500/45"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-xs font-bold text-emerald-900">
                        {course.code}
                      </span>
                      {course.credits && (
                        <span className="font-mono text-[11px] text-emerald-900/60">
                          {course.credits} cr
                        </span>
                      )}
                    </div>

                    {course.grade ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/30 bg-emerald-800 px-3 py-1 font-mono text-xs font-bold text-white shadow-sm">
                        <span>{course.grade}</span>
                        <span className="text-emerald-200">· {course.gradePoint}</span>
                      </span>
                    ) : (
                      <span className="rounded-full border border-emerald-900/15 bg-emerald-50/70 px-3 py-1 font-mono text-[10px] font-medium text-emerald-800/70">
                        Grade Pending
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-emerald-950">
                    {course.title}
                  </h3>

                  <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/75 px-3 py-1 font-mono text-[11px] font-medium text-emerald-800">
                    <User className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Course Teacher: {course.instructor}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-emerald-950/75">
                    {course.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-emerald-900/10 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setExpandedId(isOpen ? null : course.id);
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
                    <motion.ul
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 space-y-2 rounded-2xl border border-emerald-900/10 bg-[#f6fbf8] p-4"
                    >
                      {course.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-emerald-950/85"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
