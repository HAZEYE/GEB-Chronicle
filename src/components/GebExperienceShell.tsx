"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Dna,
  FileText,
  FlaskConical,
  GraduationCap,
  MapPin,
  Microscope,
} from "lucide-react";
import { computeJourneyStats, gebJourney } from "@/data/gebJourney";
import { bioAudio } from "@/components/BioAudioEngine";
import { BioWebGLStage } from "@/components/BioWebGLStage";
import { MicroscopeCursor } from "@/components/MicroscopeCursor";
import { SequencerPreloader } from "@/components/SequencerPreloader";
import { BioHud } from "@/components/BioHud";
import { KineticHeading } from "@/components/KineticText";
import { SemesterTimeline } from "@/components/SemesterTimeline";
import { LabEquipmentAtlas } from "@/components/LabEquipmentAtlas";
import { LabLogbook } from "@/components/LabLogbook";
import { DnaPlayground } from "@/components/DnaPlayground";

const TICKER_ITEMS = [
  "DIU · DEPT. OF GENETIC ENGINEERING & BIOTECHNOLOGY",
  "5'—ATG GCT GGA TTC CGG AAC TGC—3'",
  "PCR THERMAL CYCLING · 95°C → 58°C → 72°C",
  "AGAROSE GEL ELECTROPHORESIS · 302 nm UV",
  "CTAB GENOMIC DNA EXTRACTION · A260/A280 ≈ 1.84",
  "FACULTY OF HEALTH & LIFE SCIENCES · DAFFODIL SMART CITY",
];

export function GebExperienceShell() {
  const [audioOn, setAudioOn] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const stats = computeJourneyStats();
  const { profile } = gebJourney;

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
      {/* Full-bleed interactive 3D Three.js Green & White DNA Stage */}
      <BioWebGLStage />

      {/* Custom dual-layer microscope reticle cursor */}
      <MicroscopeCursor />

      {/* Audio-gated DNA sequencer preloader */}
      <SequencerPreloader onAudioChange={setAudioOn} />

      {/* Fixed Peripheral Telemetry HUD + Right Scroll Rail */}
      <BioHud audioOn={audioOn} onToggleAudio={handleToggleAudio} />

      <main className="relative z-10">
        {/* ================= CH 00 · ORIGIN HERO ================= */}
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
                className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-emerald-200 bg-white/85 px-4 py-1.5 shadow-sm backdrop-blur-md"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-900">
                  {profile.university} · GEB
                </span>
                <span className="hidden h-3 w-px bg-emerald-200 sm:inline-block" />
                <span className="hidden font-mono text-[11px] font-medium text-emerald-700 sm:inline">
                  Active: {stats.activeSemesterLabel}
                </span>
              </motion.div>

              <KineticHeading
                as="h1"
                text={profile.headline}
                className="mt-6 font-display text-4xl font-bold tracking-tight text-emerald-950 sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]"
              />

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="mt-6 max-w-2xl text-base leading-relaxed text-emerald-950/75 sm:text-lg"
              >
                {profile.subheadline}
              </motion.p>

              {/* Hero CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#equipment"
                  onClick={() => bioAudio.playTick(680)}
                  data-cursor="LAB ATLAS"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-800 px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(6,95,70,0.45)] transition-all hover:scale-105 hover:bg-emerald-700"
                >
                  <Microscope className="h-4 w-4 text-emerald-200" />
                  Explore Lab Equipment
                </a>

                <a
                  href="#journey"
                  onClick={() => bioAudio.playTick(620)}
                  data-cursor="4-YR LOG"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-white/85 px-5 py-3 text-sm font-semibold text-emerald-900 shadow-sm backdrop-blur-md transition-colors hover:border-emerald-500 hover:bg-emerald-50"
                >
                  <GraduationCap className="h-4 w-4 text-emerald-700" />
                  4-Year Chronicle
                </a>

                <a
                  href="#logbook"
                  onClick={() => bioAudio.playTick(580)}
                  data-cursor="PROTOCOLS"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-5 py-3 text-sm font-medium text-emerald-900 backdrop-blur-md transition-colors hover:border-emerald-400 hover:bg-emerald-100/80"
                >
                  <FlaskConical className="h-4 w-4 text-emerald-700" />
                  Wet-Lab Logs
                </a>
              </motion.div>

              {/* Live HUD Stat Cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="mt-12 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {[
                  {
                    value: stats.activeSemesterLabel,
                    label: `of ${stats.totalSemesters} Semesters`,
                    accent: "text-emerald-800",
                  },
                  {
                    value: `${stats.equipmentMastered}`,
                    label: "Lab Instruments",
                    accent: "text-emerald-700",
                  },
                  {
                    value: `${stats.totalLabHours}h`,
                    label: "Wet-Lab Hours",
                    accent: "text-green-700",
                  },
                  {
                    value:
                      stats.completedCredits > 0
                        ? `${stats.completedCredits} cr`
                        : `${stats.activeCredits} cr`,
                    label:
                      stats.completedCredits > 0
                        ? `of ${stats.totalProgramCredits} B.Sc.`
                        : "Active Sem 01 Load",
                    accent: "text-emerald-900",
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-emerald-900/10 bg-white/82 p-4 shadow-[0_12px_32px_-16px_rgba(6,95,70,0.16)] backdrop-blur-xl"
                  >
                    <div className={`font-mono text-xl font-bold ${stat.accent}`}>
                      {stat.value}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-900/60">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Bottom Scroll Cue + Campus Metadata */}
          <div className="mx-auto mt-10 flex w-full max-w-6xl items-end justify-between gap-4">
            <div className="hidden items-center gap-2 font-mono text-[11px] text-emerald-900/65 sm:flex">
              <MapPin className="h-3.5 w-3.5 text-emerald-600" />
              <span>
                {profile.faculty} · {profile.campus}
              </span>
            </div>

            <a
              href="#journey"
              data-cursor="SCROLL"
              className="mx-auto flex flex-col items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-emerald-800/75 transition-colors hover:text-emerald-950 sm:mx-0"
            >
              <span>Scroll to Sequence</span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              >
                <ArrowDown className="h-3.5 w-3.5 text-emerald-600" />
              </motion.span>
            </a>

            <div className="hidden font-mono text-[11px] text-emerald-900/55 lg:block">
              ID: {profile.studentId}
            </div>
          </div>
        </section>

        {/* Crisp Forest-Green DNA & DIU GEB Telemetry Marquee Strip */}
        <div className="relative overflow-hidden border-y border-emerald-800/15 bg-emerald-900 py-3.5 text-emerald-50">
          <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.22em]">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-4">
                <Dna className="h-3.5 w-3.5 text-emerald-300" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* ================= CH 01 · 4-YEAR SEMESTER CHRONICLE ================= */}
        <SemesterTimeline />

        {/* ================= CH 02 · INTERACTIVE LAB EQUIPMENT ATLAS ================= */}
        <LabEquipmentAtlas />

        {/* ================= CH 03 · WET-LAB EXPERIMENT LOGBOOK ================= */}
        <LabLogbook />

        {/* ================= CH 04 · LIVE DNA CONSOLE & SKILLS ================= */}
        <DnaPlayground />

        {/* ================= CH 05 · MODERN DEEP-FOREST EDITORIAL FOOTER ================= */}
        <footer
          id="contact"
          className="relative scroll-mt-20 border-t border-emerald-800/20 bg-emerald-950 py-20 text-emerald-50"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-300">
                  05 / Open for Research Collaboration &amp; Lab Internships
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                  Building a career in Genetic Engineering &amp; Biotechnology.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-emerald-100/75">
                  {profile.program} · {profile.university}. Interested in{" "}
                  {profile.researchInterests.join(", ")}.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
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
                    data-cursor="PRINT CV"
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-900/70 px-5 py-2.5 font-mono text-xs text-emerald-50 transition-colors hover:border-emerald-300 hover:bg-emerald-800"
                  >
                    <FileText className="h-3.5 w-3.5 text-emerald-300" />
                    Printable Lab CV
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
                  data-cursor="REPLAY"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-white/10 px-4 py-2 font-mono text-xs text-white transition-colors hover:bg-white/20"
                >
                  Begin Again
                  <ArrowUp className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-emerald-800 pt-6 font-mono text-[11px] text-emerald-300/70 sm:flex-row sm:items-center">
              <span>
                © {new Date().getFullYear()} {profile.name} · DIU GEB 4-Year Chronicle
              </span>
              <span>{profile.campus}</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
