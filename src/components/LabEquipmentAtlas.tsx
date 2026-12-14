"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ListChecks,
  Sparkles,
  X,
} from "lucide-react";
import {
  gebJourney,
  type EquipmentDomain,
  type LabEquipment,
} from "@/data/gebJourney";
import { EquipmentSchematic } from "@/components/EquipmentSchematic";
import { EquipmentSimulator } from "@/components/EquipmentSimulator";
import { KineticHeading } from "@/components/KineticText";
import { bioAudio } from "@/components/BioAudioEngine";

const domains: ("All" | EquipmentDomain)[] = [
  "All",
  "Molecular Biology",
  "Microbiology",
  "Biochemistry & Analytical",
  "Cell & Tissue Culture",
];

export function LabEquipmentAtlas() {
  const [selectedDomain, setSelectedDomain] = useState<"All" | EquipmentDomain>("All");
  const [activeInstrument, setActiveInstrument] = useState<LabEquipment | null>(null);

  const items =
    selectedDomain === "All"
      ? gebJourney.equipment
      : gebJourney.equipment.filter((eq) => eq.domain === selectedDomain);

  useEffect(() => {
    if (!activeInstrument) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveInstrument(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeInstrument]);

  return (
    <section id="equipment" className="relative scroll-mt-20 py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">
              02 / Interactive Lab Equipment Atlas
            </p>
            <KineticHeading
              text="Instruments I operate, calibrate & troubleshoot."
              className="mt-3 font-display text-3xl font-bold tracking-tight text-emerald-950 sm:text-5xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-emerald-950/75 sm:text-base">
              Every machine I&apos;ve learned hands-on in the DIU GEB laboratories. Click any
              instrument card to open its{" "}
              <span className="font-semibold text-emerald-800">
                live interactive simulator console
              </span>
              , SOP steps, safety notes, and lessons learned at the bench.
            </p>
          </div>
        </div>

        {/* Filter bar */}
        <div className="mt-8 flex flex-wrap gap-2">
          {domains.map((domain) => {
            const active = selectedDomain === domain;
            return (
              <button
                key={domain}
                type="button"
                onClick={() => {
                  setSelectedDomain(domain);
                  bioAudio.playTick(600);
                }}
                data-cursor="FILTER"
                className={`whitespace-nowrap rounded-full border px-4 py-1.5 font-mono text-xs transition-all ${
                  active
                    ? "border-emerald-800 bg-emerald-800 font-semibold text-white shadow-sm"
                    : "border-emerald-900/15 bg-white/85 text-emerald-900/80 hover:border-emerald-500 hover:text-emerald-950"
                }`}
              >
                {domain}
              </button>
            );
          })}
        </div>

        {/* Equipment Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {items.map((eq, index) => (
            <motion.article
              key={eq.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
              whileHover={{ y: -5 }}
              onClick={() => {
                setActiveInstrument(eq);
                bioAudio.playTick(740);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveInstrument(eq);
                }
              }}
              tabIndex={0}
              role="button"
              data-cursor="SIMULATE"
              aria-label={`Inspect ${eq.name} simulator and lab notes`}
              className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-emerald-900/12 bg-white/90 p-5 shadow-[0_18px_50px_-24px_rgba(6,95,70,0.16)] backdrop-blur-xl transition-all hover:border-emerald-500/50 hover:shadow-[0_24px_60px_-20px_rgba(6,95,70,0.24)] focus:outline-none focus:ring-2 focus:ring-emerald-600/50"
            >
              <div>
                <EquipmentSchematic kind={eq.simulator} accent={eq.accent} />

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-800">
                      {eq.domain}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-emerald-700">
                      Sem 0{eq.semesterLearned} · {eq.proficiency}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-800 transition-transform group-hover:translate-x-0.5">
                    Simulate
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-emerald-950">{eq.name}</h3>
                <p className="font-mono text-[11px] text-emerald-900/55">{eq.model}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-emerald-950/75">{eq.purpose}</p>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-emerald-900/10 pt-4">
                {eq.specs.map((spec) => (
                  <div key={spec.label} className="rounded-lg bg-emerald-50/70 p-2.5">
                    <div className="font-mono text-xs font-bold text-emerald-950">{spec.value}</div>
                    <div className="text-[10px] text-emerald-900/55">{spec.label}</div>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Portal Modal: Crisp White & Green Instrument Console */}
      {activeInstrument &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-emerald-950/55 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setActiveInstrument(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="instrument-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-emerald-200 bg-white p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveInstrument(null)}
                aria-label="Close instrument console"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-900 transition-colors hover:bg-emerald-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-800">
                  {activeInstrument.domain}
                </span>
                <span className="font-semibold text-emerald-700">
                  Learned Semester 0{activeInstrument.semesterLearned} ·{" "}
                  {activeInstrument.proficiency}
                </span>
              </div>

              <h3
                id="instrument-modal-title"
                className="mt-3 font-display text-2xl font-bold text-emerald-950 sm:text-3xl"
              >
                {activeInstrument.name}
              </h3>
              <p className="font-mono text-xs text-emerald-900/60">{activeInstrument.model}</p>

              <div className="mt-5">
                <EquipmentSimulator kind={activeInstrument.simulator} />
              </div>

              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                  What I Learned Hands-On
                </h4>
                <ul className="mt-3 space-y-2">
                  {activeInstrument.whatILearned.map((note) => (
                    <li key={note} className="flex items-start gap-2.5 text-sm text-emerald-950/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                  <ListChecks className="h-3.5 w-3.5 text-emerald-600" />
                  Standard Operating Procedure (SOP)
                </h4>
                <ol className="mt-3 space-y-2">
                  {activeInstrument.sopSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-emerald-950/80">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-emerald-200 bg-emerald-50 font-mono text-[10px] font-bold text-emerald-800">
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
                  Biosafety &amp; Calibration Rules
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-emerald-950/85">
                  {activeInstrument.safetyAndCalibration.map((rule) => (
                    <li key={rule}>• {rule}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-emerald-900/10 pt-4 font-mono text-[11px] text-emerald-900/60">
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5 text-emerald-700" />
                  DIU GEB Instrument Log
                </span>
                <button
                  type="button"
                  onClick={() => setActiveInstrument(null)}
                  className="rounded-full bg-emerald-800 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Close Console
                </button>
              </div>
            </motion.div>
          </div>,
          document.body
        )}
    </section>
  );
}
