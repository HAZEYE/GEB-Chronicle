"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Dna,
  FileText,
  FlaskConical,
  MapPin,
  Microscope,
} from "lucide-react";
import { gebChronicle } from "@/data/gebJourney";
import { bioAudio } from "@/components/BioAudioEngine";
import { BioWebGLStage } from "@/components/BioWebGLStage";
import { MicroscopeCursor } from "@/components/MicroscopeCursor";
import { BioHud } from "@/components/BioHud";
import { DiuMicroMark } from "@/components/DiuBadge";
import { KineticHeading } from "@/components/KineticText";
import { TheoryClassesSection } from "@/components/TheoryClassesSection";
import { LabCoursesSection } from "@/components/LabCoursesSection";
import { LabExperienceSection } from "@/components/LabExperienceSection";
import { CvSection } from "@/components/CvSection";

const TICKER_ITEMS = [
  "AREFIN RAHMAN · REG ID 263-59-037 · BATCH 6 (263-A)",
  "DIU · DEPT. OF GENETIC ENGINEERING & BIOTECHNOLOGY",
  "FALL 2026 RESULT · SGPA 3.65 / 4.00",
  "BASIC PLANT SCIENCE A+ (4.00) · ANIMAL SCIENCES A (3.75) · PLANT PRACTICAL A (3.75)",
  "ANIMAL PRACTICAL A- (3.50) · INTRO TO GEB B (3.00)",
];

export function GebExperienceShell() {
  const [audioOn, setAudioOn] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { profile, theoryCourses, labCourses, labWorkLogs, equipmentLearned } = gebChronicle;

  const handleToggleAudio = () => {
    const next = bioAudio.toggle();
    setAudioOn(next);
    if (next) bioAudio.playTick(680);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      bioAudio.playTick(760);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#f8fcfa] text-emerald-950">
      <BioWebGLStage />
      <MicroscopeCursor />
      <BioHud audioOn={audioOn} onToggleAudio={handleToggleAudio} />

      <main className="relative z-10">
        {/* ================= 00 · OVERVIEW HERO ================= */}
        <section
          id="origin"
          className="relative flex min-h-screen flex-col justify-between px-5 pb-12 pt-28 sm:px-8"
        >
          <div className="mx-auto my-auto w-full max-w-6xl">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-emerald-200 bg-white/88 px-4 py-1.5 shadow-sm backdrop-blur-md"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-900">
                  <DiuMicroMark className="h-3.5 w-3.5 text-blue-800/80" />
                  DIU · GEB · {profile.batch}
                </span>
                <span className="hidden h-3 w-px bg-emerald-200 sm:inline-block" />
                <span className="hidden font-mono text-[11px] font-medium text-emerald-700 sm:inline">
                  {profile.currentTerm} · Semester 0{profile.currentSemester}
                </span>
              </motion.div>

              <KineticHeading
                as="h1"
                text={profile.headline}
                className="mt-6 font-display text-4xl font-bold tracking-tight text-emerald-950 sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]"
              />

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mt-5 max-w-2xl text-base leading-relaxed text-emerald-950/75 sm:text-lg"
              >
                {profile.subheadline}
              </motion.p>

              {/* Direct Jump Pills to the 3 Dedicated Sections */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#theory"
                  onClick={() => bioAudio.playTick(620)}
                  data-cursor="THEORY"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-800 px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(6,95,70,0.45)] transition-all hover:scale-105 hover:bg-emerald-700"
                >
                  <BookOpen className="h-4 w-4 text-emerald-200" />
                  Theory Classes
                </a>

                <a
                  href="#labs"
                  onClick={() => bioAudio.playTick(660)}
                  data-cursor="LABS"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-white/88 px-5 py-3 text-sm font-semibold text-emerald-900 shadow-sm backdrop-blur-md transition-colors hover:border-emerald-500 hover:bg-emerald-50"
                >
                  <FlaskConical className="h-4 w-4 text-emerald-700" />
                  Lab Courses
                </a>

                <a
                  href="#lab-work"
                  onClick={() => bioAudio.playTick(700)}
                  data-cursor="LAB WORK"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/85 px-5 py-3 text-sm font-medium text-emerald-900 backdrop-blur-md transition-colors hover:border-emerald-400 hover:bg-emerald-100/80"
                >
                  <Microscope className="h-4 w-4 text-emerald-700" />
                  Lab Work &amp; Equipment
                </a>

                <a
                  href="#cv"
                  onClick={() => bioAudio.playTick(740)}
                  data-cursor="CV"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-300/80 bg-white/85 px-5 py-3 text-sm font-medium text-emerald-900 backdrop-blur-md transition-colors hover:border-emerald-500 hover:bg-emerald-50"
                >
                  <FileText className="h-4 w-4 text-emerald-700" />
                  Full CV
                </a>
              </motion.div>

              {/* Strictly Real Current Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="mt-12 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {[
                  {
                    value: profile.latestSgpa,
                    label: "Fall 2026 SGPA",
                  },
                  {
                    value: `Sem 0${profile.currentSemester}`,
                    label: `${profile.publishedCredits} Credits`,
                  },
                  {
                    value: `${theoryCourses.length} / ${labCourses.length}`,
                    label: "Theory & Labs",
                  },
                  {
                    value: `${labWorkLogs.length} / ${equipmentLearned.length}`,
                    label: "Logs & Tools",
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-emerald-900/10 bg-white/84 p-4 shadow-[0_12px_32px_-16px_rgba(6,95,70,0.16)] backdrop-blur-xl"
                  >
                    <div className="font-mono text-xl font-bold text-emerald-900">{stat.value}</div>
                    <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-900/60">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Clean Socials Row */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.48 }}
                className="mt-6 flex flex-wrap items-center gap-2"
              >
                {profile.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                    data-cursor="OPEN"
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-900/12 bg-white/85 px-3.5 py-1.5 font-mono text-[11px] font-medium text-emerald-900 shadow-sm backdrop-blur-md transition-all hover:border-emerald-500 hover:bg-emerald-50"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="h-3 w-3 text-emerald-600" />
                  </a>
                ))}
              </motion.div>
            </div>
          </div>

          <div className="mx-auto mt-10 flex w-full max-w-6xl items-end justify-between gap-4">
            <div className="hidden items-center gap-2 font-mono text-[11px] text-emerald-900/65 sm:flex">
              <MapPin className="h-3.5 w-3.5 text-emerald-600" />
              <span>
                {profile.university} · {profile.campus}
              </span>
            </div>

            <a
              href="#theory"
              data-cursor="SCROLL"
              className="mx-auto flex flex-col items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-emerald-800/75 transition-colors hover:text-emerald-950 sm:mx-0"
            >
              <span>Scroll</span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              >
                <ArrowDown className="h-3.5 w-3.5 text-emerald-600" />
              </motion.span>
            </a>

            <div className="hidden font-mono text-[11px] font-medium text-emerald-900/60 lg:block">
              ID: {profile.studentId}
            </div>
          </div>
        </section>

        {/* Clean Forest-Green Ticker */}
        <div className="relative overflow-hidden border-y border-emerald-800/15 bg-emerald-900 py-3 text-emerald-50">
          <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.22em]">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-4">
                <Dna className="h-3.5 w-3.5 text-emerald-300" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* ================= 01 · THEORY CLASSES ================= */}
        <TheoryClassesSection />

        {/* ================= 02 · LAB COURSES ================= */}
        <LabCoursesSection />

        {/* ================= 03 · LAB WORK, EXPERIENCE & EQUIPMENT ================= */}
        <LabExperienceSection />

        {/* ================= 04 · DIRECT CURRICULUM VITAE ================= */}
        <CvSection />

        {/* ================= 05 · CONNECT FOOTER ================= */}
        <footer
          id="contact"
          className="relative scroll-mt-20 border-t border-emerald-800/20 bg-emerald-950 py-16 text-emerald-50"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-300">
                  05 / {profile.siteTitle}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {profile.name} · ID {profile.studentId}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-emerald-100/75">
                  {profile.program} ({profile.batch}, {profile.currentTerm}) at {profile.university}.
                  Updated at the end of every semester with real completed coursework and lab work.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    data-cursor="COPY"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-xs font-semibold text-emerald-950 transition-transform hover:scale-105 hover:bg-emerald-50"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        Copied {profile.email}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-emerald-700" />
                        {profile.email}
                      </>
                    )}
                  </button>

                  <Link
                    href="/resume"
                    data-cursor="CV"
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-900/70 px-5 py-2.5 font-mono text-xs text-emerald-50 transition-colors hover:border-emerald-300 hover:bg-emerald-800"
                  >
                    <FileText className="h-3.5 w-3.5 text-emerald-300" />
                    Printable CV
                  </Link>
                </div>
              </div>

              <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
                <div className="flex flex-wrap gap-2 lg:justify-end">
                  {profile.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                      data-cursor="OPEN"
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-900/50 px-3.5 py-1.5 font-mono text-xs text-emerald-100 transition-colors hover:border-emerald-300 hover:bg-emerald-800"
                    >
                      {s.label}
                      <ArrowUpRight className="h-3 w-3 text-emerald-300" />
                    </a>
                  ))}
                </div>

                <a
                  href="#origin"
                  onClick={() => bioAudio.playTick(560)}
                  data-cursor="TOP"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-white/10 px-4 py-2 font-mono text-xs text-white transition-colors hover:bg-white/20"
                >
                  Back to Top
                  <ArrowUp className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-emerald-800 pt-6 font-mono text-[11px] text-emerald-300/70 sm:flex-row sm:items-center">
              <span className="inline-flex items-center gap-2">
                <DiuMicroMark className="h-3.5 w-3.5 text-emerald-300" />
                © {new Date().getFullYear()} {profile.name} · {profile.siteTitle}
              </span>
              <span>{profile.campus}</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
